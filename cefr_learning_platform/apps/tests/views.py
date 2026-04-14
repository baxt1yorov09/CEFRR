"""
Views for test center app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, F, Sum
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Assessment, Question, UserAssessment, UserAnswer,
    AssessmentAnalytics, StudyRecommendation
)
from .serializers import (
    AssessmentSerializer, QuestionSerializer, UserAssessmentSerializer,
    UserAnswerSerializer, StudyRecommendationSerializer, AssessmentStartSerializer,
    AnswerSubmissionSerializer, AssessmentStatsSerializer
)


class AssessmentListView(generics.ListAPIView):
    """List available assessments."""
    serializer_class = AssessmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Assessment.objects.filter(is_active=True, is_published=True)
        
        # Filter by type
        assessment_type = self.request.query_params.get('type')
        if assessment_type:
            queryset = queryset.filter(assessment_type=assessment_type)
        
        # Filter by skill
        skill = self.request.query_params.get('skill')
        if skill:
            queryset = queryset.filter(skill=skill)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(
                Q(target_level=level) |
                Q(min_level__lte=level, max_level__gte=level)
            )
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search)
            )
        
        return queryset.order_by('-created_at')


class AssessmentDetailView(generics.RetrieveAPIView):
    """Get assessment details."""
    serializer_class = AssessmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Assessment.objects.filter(is_active=True, is_published=True)


class StartAssessmentView(generics.GenericAPIView):
    """Start an assessment."""
    serializer_class = AssessmentStartSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        assessment_id = serializer.validated_data['assessment_id']
        
        try:
            assessment = Assessment.objects.get(id=assessment_id)
        except Assessment.DoesNotExist:
            return Response(
                {'error': 'Assessment not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if user has attempts remaining
        user_assessments = UserAssessment.objects.filter(
            user=request.user, assessment=assessment
        )
        
        if user_assessments.count() >= assessment.max_attempts:
            return Response(
                {'error': 'Maximum attempts reached'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if there's an in-progress assessment
        in_progress = user_assessments.filter(status='in_progress').first()
        if in_progress:
            return Response({
                'message': 'Assessment already in progress',
                'session_id': in_progress.session_id,
                'user_assessment': UserAssessmentSerializer(in_progress).data
            })
        
        # Create new user assessment
        attempt_number = user_assessments.count() + 1
        time_limit_expires = None
        if assessment.duration_minutes:
            time_limit_expires = timezone.now() + timezone.timedelta(minutes=assessment.duration_minutes)
        
        user_assessment = UserAssessment.objects.create(
            user=request.user,
            assessment=assessment,
            attempt_number=attempt_number,
            time_limit_expires_at=time_limit_expires,
            status='in_progress'
        )
        
        return Response({
            'message': 'Assessment started successfully',
            'session_id': user_assessment.session_id,
            'user_assessment': UserAssessmentSerializer(user_assessment).data
        })


class GetAssessmentQuestionsView(generics.GenericAPIView):
    """Get questions for an assessment."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, session_id):
        try:
            user_assessment = UserAssessment.objects.get(
                session_id=session_id, user=request.user
            )
        except UserAssessment.DoesNotExist:
            return Response(
                {'error': 'Invalid session ID'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if user_assessment.status != 'in_progress':
            return Response(
                {'error': 'Assessment is not in progress'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check time limit
        if user_assessment.time_limit_expires_at and timezone.now() > user_assessment.time_limit_expires_at:
            user_assessment.status = 'expired'
            user_assessment.save()
            return Response(
                {'error': 'Assessment time limit expired'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Get questions
        questions = user_assessment.assessment.questions.all()
        if user_assessment.assessment.randomize_questions:
            questions = questions.order_by('?')
        
        serializer = QuestionSerializer(questions, many=True)
        return Response(serializer.data)


class SubmitAnswerView(generics.GenericAPIView):
    """Submit answer to a question."""
    serializer_class = AnswerSubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        session_id = serializer.validated_data['session_id']
        question_id = serializer.validated_data['question_id']
        answer = serializer.validated_data['answer']
        time_taken = serializer.validated_data.get('time_taken_seconds', 0)
        confidence = serializer.validated_data.get('confidence')
        
        try:
            user_assessment = UserAssessment.objects.get(
                session_id=session_id, user=request.user
            )
            question = Question.objects.get(id=question_id)
        except (UserAssessment.DoesNotExist, Question.DoesNotExist):
            return Response(
                {'error': 'Invalid session or question'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if user_assessment.status != 'in_progress':
            return Response(
                {'error': 'Assessment is not in progress'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create or update answer
        user_answer, created = UserAnswer.objects.get_or_create(
            user_assessment=user_assessment,
            question=question,
            defaults={
                'user_answer': answer,
                'time_taken_seconds': time_taken,
                'confidence': confidence
            }
        )
        
        if not created:
            user_answer.user_answer = answer
            user_answer.time_taken_seconds = time_taken
            user_answer.confidence = confidence
            user_answer.save()
        
        # Check if correct and calculate score
        is_correct = answer.lower().strip() == question.correct_answer.lower().strip()
        user_answer.is_correct = is_correct
        user_answer.points_earned = question.points if is_correct else 0
        user_answer.save()
        
        return Response({
            'message': 'Answer submitted successfully',
            'is_correct': is_correct,
            'points_earned': user_answer.points_earned
        })


class CompleteAssessmentView(generics.GenericAPIView):
    """Complete an assessment."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, session_id):
        try:
            user_assessment = UserAssessment.objects.get(
                session_id=session_id, user=request.user
            )
        except UserAssessment.DoesNotExist:
            return Response(
                {'error': 'Invalid session ID'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if user_assessment.status != 'in_progress':
            return Response(
                {'error': 'Assessment is not in progress'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Calculate final score
        answers = user_assessment.answers.all()
        total_points = answers.aggregate(total=Sum('points_earned'))['total'] or 0
        max_points = user_assessment.assessment.total_points
        
        percentage = (total_points / max_points * 100) if max_points > 0 else 0
        passed = percentage >= user_assessment.assessment.passing_score
        
        # Update user assessment
        user_assessment.completed_at = timezone.now()
        user_assessment.status = 'completed'
        user_assessment.score = total_points
        user_assessment.percentage = percentage
        user_assessment.passed = passed
        
        # Calculate recommended CEFR level for placement tests
        if user_assessment.assessment.assessment_type == 'placement':
            user_assessment.recommended_level = self.calculate_cefr_level(percentage)
            user_assessment.confidence_score = min(100, percentage + 10)
        
        user_assessment.save()
        
        # Generate study recommendations
        self.generate_recommendations(user_assessment)
        
        # Update user's current level if this is a placement test
        if user_assessment.assessment.assessment_type == 'placement' and passed:
            request.user.current_level = user_assessment.recommended_level
            request.user.save(update_fields=['current_level'])
        
        return Response({
            'message': 'Assessment completed successfully',
            'score': total_points,
            'percentage': percentage,
            'passed': passed,
            'recommended_level': user_assessment.recommended_level,
            'user_assessment': UserAssessmentSerializer(user_assessment).data
        })
    
    def calculate_cefr_level(self, percentage):
        """Calculate CEFR level based on percentage score."""
        if percentage >= 90:
            return 'C2'
        elif percentage >= 80:
            return 'C1'
        elif percentage >= 70:
            return 'B2'
        elif percentage >= 60:
            return 'B1'
        elif percentage >= 50:
            return 'A2'
        else:
            return 'A1'
    
    def generate_recommendations(self, user_assessment):
        """Generate personalized study recommendations."""
        # Get weak areas from incorrect answers
        incorrect_answers = user_assessment.answers.filter(is_correct=False)
        
        for answer in incorrect_answers:
            # Create recommendations based on question type and skill
            StudyRecommendation.objects.create(
                user=user_assessment.user,
                user_assessment=user_assessment,
                recommendation_type='lesson',
                title=f"Practice {answer.question.question_type}",
                description=f"Focus on improving your {answer.question.question_type} skills",
                priority=5,
                target_skill=user_assessment.assessment.skill
            )


class UserAssessmentListView(generics.ListAPIView):
    """List user's assessment attempts."""
    serializer_class = UserAssessmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserAssessment.objects.filter(user=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by assessment type
        assessment_type = self.request.query_params.get('type')
        if assessment_type:
            queryset = queryset.filter(assessment__assessment_type=assessment_type)
        
        return queryset.order_by('-started_at')


class StudyRecommendationListView(generics.ListAPIView):
    """List user's study recommendations."""
    serializer_class = StudyRecommendationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = StudyRecommendation.objects.filter(
            user=self.request.user,
            is_completed=False
        )
        
        # Filter by type
        recommendation_type = self.request.query_params.get('type')
        if recommendation_type:
            queryset = queryset.filter(recommendation_type=recommendation_type)
        
        return queryset.order_by('priority', '-created_at')


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def assessment_stats(request):
    """Get user's assessment statistics."""
    user = request.user
    
    # Basic stats
    total_assessments = UserAssessment.objects.filter(user=user).count()
    completed_assessments = UserAssessment.objects.filter(
        user=user, status='completed'
    ).count()
    
    # Score statistics
    completed = UserAssessment.objects.filter(user=user, status='completed')
    average_score = completed.aggregate(avg=Avg('percentage'))['avg'] or 0
    highest_score = completed.aggregate(max=Max('percentage'))['max'] or 0
    
    # Current level
    current_level = user.current_level
    
    # Recommended level from latest placement test
    latest_placement = UserAssessment.objects.filter(
        user=user,
        assessment__assessment_type='placement',
        status='completed'
    ).order_by('-completed_at').first()
    
    recommended_level = latest_placement.recommended_level if latest_placement else current_level
    
    # Time spent
    time_spent = 0
    for assessment in completed:
        if assessment.completed_at and assessment.started_at:
            time_spent += int((assessment.completed_at - assessment.started_at).total_seconds() / 60)
    
    # Improvement rate
    improvement_rate = 0.0
    if completed.count() > 1:
        recent_avg = completed.order_by('-completed_at')[:5].aggregate(
            avg=Avg('percentage')
        )['avg'] or 0
        
        overall_avg = completed.aggregate(avg=Avg('percentage'))['avg'] or 0
        
        if overall_avg > 0:
            improvement_rate = ((recent_avg - overall_avg) / overall_avg) * 100
    
    data = {
        'total_assessments': total_assessments,
        'completed_assessments': completed_assessments,
        'average_score': round(average_score, 1),
        'highest_score': highest_score,
        'current_level': current_level,
        'recommended_level': recommended_level,
        'time_spent_minutes': time_spent,
        'improvement_rate': round(improvement_rate, 1)
    }
    
    serializer = AssessmentStatsSerializer(data)
    return Response(serializer.data)