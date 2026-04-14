"""
Views for Grammar API.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action, authentication_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.db.models import Count, Q, Avg, Prefetch
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import (
    GrammarTopic, GrammarExercise, UserGrammarProgress,
    GrammarTestAttempt, GrammarChatSession, GrammarUserStats
)
from .serializers import (
    GrammarTopicSerializer, GrammarTopicDetailSerializer, GrammarExerciseSerializer,
    GrammarExerciseDetailSerializer, UserGrammarProgressSerializer,
    GrammarTestAttemptSerializer, GrammarTestSubmissionSerializer,
    GrammarChatSessionSerializer, GrammarChatMessageSerializer,
    GrammarUserStatsSerializer, GrammarProgressDetailSerializer,
    ExerciseSubmissionSerializer, GrammarTopicListSerializer
)


class GrammarTopicViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for Grammar Topics."""
    queryset = GrammarTopic.objects.all()
    lookup_field = 'slug'
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['level', 'category', 'difficulty']
    search_fields = ['title', 'description']
    ordering_fields = ['level', 'category', 'difficulty', 'order']
    ordering = ['level', 'category', 'order']
    
    def get_object(self):
        """Override get_object to handle slug lookup properly."""
        queryset = self.get_queryset()
        slug = self.kwargs.get(self.lookup_field)
        obj = get_object_or_404(queryset, slug=slug)
        self.check_object_permissions(self.request, obj)
        return obj
    
    def get_serializer_class(self):
        """Return appropriate serializer based on action."""
        if self.action == 'retrieve':
            return GrammarTopicDetailSerializer
        return GrammarTopicListSerializer
    
    @action(detail=True, methods=['get'])
    def exercises(self, request, slug=None):
        """Get exercises for a specific topic."""
        print(f"DEBUG: exercises action called with slug={slug}")  # Debug
        
        # Get topic by slug
        topic = GrammarTopic.objects.get(slug=slug)
        exercises = topic.exercises.all().order_by('order')
        serializer = GrammarExerciseSerializer(
            exercises, 
            many=True, 
            context={'request': request}
        )
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def start(self, request, slug=None):
        """Start learning a topic."""
        print(f"DEBUG: start action called with slug={slug}")  # Debug
        print(f"DEBUG: request.user: {request.user}")  # Debug
        print(f"DEBUG: request.auth: {request.auth}")  # Debug
        
        # Get topic by slug
        topic = GrammarTopic.objects.get(slug=slug)
        
        progress, created = UserGrammarProgress.objects.get_or_create(
            user=request.user,
            topic=topic,
            defaults={
                'status': 'in_progress',
                'last_accessed': timezone.now()
            }
        )
        
        if not created and progress.status == 'not_started':
            progress.status = 'in_progress'
            progress.last_accessed = timezone.now()
            progress.save()
        
        serializer = UserGrammarProgressSerializer(progress)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def start_test(self, request, slug=None):
        """Start a test for a topic."""
        print(f"DEBUG: start_test action called with slug={slug}")  # Debug
        
        # Get topic by slug
        topic = GrammarTopic.objects.get(slug=slug)
        
        # Get exercises for test (limit to 20 questions)
        exercises = list(topic.exercises.all()[:20])
        
        if not exercises:
            return Response(
                {'error': 'No exercises available for this topic'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create test attempt
        attempt = GrammarTestAttempt.objects.create(
            user=request.user,
            topic=topic,
            total_questions=len(exercises)
        )
        
        # Prepare questions for the test
        questions = []
        for i, exercise in enumerate(exercises):
            questions.append({
                'id': exercise.id,
                'question': exercise.question_text,
                'type': exercise.exercise_type,
                'options': exercise.options,
                'time_limit_seconds': 60
            })
        
        return Response({
            'attempt_id': attempt.id,
            'questions': questions,
            'total_questions': len(questions),
            'time_limit_minutes': 15
        })


class GrammarExerciseViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for Grammar Exercises."""
    queryset = GrammarExercise.objects.all()
    serializer_class = GrammarExerciseDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=True, methods=['post'])
    def submit(self, request, pk=None):
        """Submit answer for an exercise."""
        exercise = self.get_object()
        serializer = ExerciseSubmissionSerializer(data=request.data)
        
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        user_answer = serializer.validated_data['answer'].strip()
        time_spent = serializer.validated_data.get('time_spent_seconds', 0)
        
        # Check if answer is correct
        is_correct = user_answer.lower() == exercise.correct_answer.lower()
        
        # Get or create user progress
        progress, created = UserGrammarProgress.objects.get_or_create(
            user=request.user,
            topic=exercise.topic,
            defaults={'status': 'in_progress'}
        )
        
        # Update progress
        progress.exercises_completed += 1
        progress.time_spent_seconds += time_spent
        
        if is_correct:
            progress.exercises_correct += 1
            progress.xp_earned += exercise.points
            progress.coins_earned += exercise.points // 2
        
        progress.last_accessed = timezone.now()
        progress.save()
        
        # Return response with feedback
        response_data = {
            'correct': is_correct,
            'explanation': exercise.explanation if is_correct else exercise.hint,
            'correct_answer': exercise.correct_answer,
            'xp_earned': exercise.points if is_correct else 0,
            'coins_earned': (exercise.points // 2) if is_correct else 0,
            'progress': {
                'exercises_completed': progress.exercises_completed,
                'exercises_correct': progress.exercises_correct,
                'completion_percentage': progress.completion_percentage,
                'accuracy_percentage': progress.accuracy_percentage
            }
        }
        
        return Response(response_data)


class GrammarTestViewSet(viewsets.GenericViewSet):
    """ViewSet for Grammar Tests."""
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=False, methods=['post'], url_path='submit/(?P<attempt_id>[^/.]+)')
    def submit_test(self, request, attempt_id=None):
        """Submit completed test."""
        try:
            attempt = GrammarTestAttempt.objects.get(
                id=attempt_id,
                user=request.user,
                completed_at__isnull=True
            )
        except GrammarTestAttempt.DoesNotExist:
            return Response(
                {'error': 'Invalid test attempt'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = GrammarTestSubmissionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        answers = serializer.validated_data['answers']
        
        # Grade the test
        correct_count = 0
        performance_breakdown = {}
        
        for answer_data in answers:
            question_id = answer_data.get('question_id')
            user_answer = answer_data.get('answer', '')
            
            try:
                exercise = GrammarExercise.objects.get(id=question_id)
                is_correct = user_answer.lower().strip() == exercise.correct_answer.lower().strip()
                
                if is_correct:
                    correct_count += 1
                
                # Track performance by exercise type
                exercise_type = exercise.exercise_type
                if exercise_type not in performance_breakdown:
                    performance_breakdown[exercise_type] = {'correct': 0, 'total': 0}
                
                performance_breakdown[exercise_type]['total'] += 1
                if is_correct:
                    performance_breakdown[exercise_type]['correct'] += 1
                    
            except GrammarExercise.DoesNotExist:
                continue
        
        # Update attempt
        attempt.correct_answers = correct_count
        attempt.answers = answers
        attempt.performance_breakdown = performance_breakdown
        attempt.completed_at = timezone.now()
        attempt.calculate_score()
        attempt.save()
        
        # Update user progress
        try:
            progress = UserGrammarProgress.objects.get(
                user=request.user,
                topic=attempt.topic
            )
            progress.test_attempts += 1
            progress.test_score = attempt.score_percentage
            progress.best_test_score = max(progress.best_test_score, attempt.score_percentage)
            
            # Mark as completed if passed
            if attempt.passed and progress.status != 'completed':
                progress.status = 'completed'
                progress.completed_at = timezone.now()
                progress.xp_earned += attempt.xp_earned
                progress.coins_earned += attempt.coins_earned
            
            progress.save()
        except UserGrammarProgress.DoesNotExist:
            pass
        
        return Response(GrammarTestAttemptSerializer(attempt).data)
    
    @action(detail=False, methods=['get'])
    def history(self, request):
        """Get user's test history."""
        attempts = GrammarTestAttempt.objects.filter(
            user=request.user,
            completed_at__isnull=False
        ).select_related('topic').order_by('-completed_at')
        
        serializer = GrammarTestAttemptSerializer(attempts, many=True)
        return Response(serializer.data)


class GrammarProgressView(APIView):
    """View for user's grammar progress."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get detailed progress overview."""
        user = request.user
        
        # Get or create user stats
        stats, created = GrammarUserStats.objects.get_or_create(user=user)
        stats.update_progress()
        
        # Get progress data
        progress_data = UserGrammarProgress.objects.filter(user=user).aggregate(
            total=Count('id'),
            completed=Count('id', filter=Q(status='completed')),
            in_progress=Count('id', filter=Q(status='in_progress')),
            not_started=Count('id', filter=Q(status='not_started')),
            avg_score=Avg('test_score')
        )
        
        total_topics = progress_data['total'] or 0
        if total_topics > 0:
            overall_percentage = (progress_data['completed'] / total_topics) * 100
        else:
            overall_percentage = 0
        
        # Progress by level
        level_progress = {}
        for level in ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']:
            level_data = UserGrammarProgress.objects.filter(
                user=user,
                topic__level=level
            ).aggregate(
                total=Count('id'),
                completed=Count('id', filter=Q(status='completed'))
            )
            
            if level_data['total'] > 0:
                level_progress[level] = {
                    'completed': level_data['completed'],
                    'total': level_data['total'],
                    'percentage': (level_data['completed'] / level_data['total']) * 100
                }
            else:
                level_progress[level] = {
                    'completed': 0,
                    'total': 0,
                    'percentage': 0
                }
        
        # Get strengths and weaknesses
        completed_topics = UserGrammarProgress.objects.filter(
            user=user,
            status='completed',
            test_score__isnull=False
        ).select_related('topic')
        
        strengths = []
        weaknesses = []
        
        for progress in completed_topics:
            if progress.test_score >= 90:
                strengths.append(progress.topic.title)
            elif progress.test_score < 70:
                weaknesses.append(progress.topic.title)
        
        # Recent activity
        recent_activity = UserGrammarProgress.objects.filter(
            user=user
        ).select_related('topic').order_by('-last_accessed')[:5]
        
        recent_data = []
        for activity in recent_activity:
            recent_data.append({
                'topic_title': activity.topic.title,
                'status': activity.status,
                'last_accessed': activity.last_accessed,
                'completion_percentage': activity.completion_percentage
            })
        
        # Recommendations (simple logic for now)
        recommendations = []
        in_progress_topics = UserGrammarProgress.objects.filter(
            user=user,
            status='in_progress'
        ).select_related('topic').order_by('last_accessed')[:3]
        
        for topic in in_progress_topics:
            recommendations.append({
                'type': 'continue_learning',
                'title': f"Continue: {topic.topic.title}",
                'description': f"You're {topic.completion_percentage:.0f}% complete",
                'topic_id': topic.topic.id
            })
        
        if not recommendations:
            # Recommend new topics
            not_started = GrammarTopic.objects.filter(
                ~Q(id__in=UserGrammarProgress.objects.filter(
                    user=user,
                    status__in=['in_progress', 'completed']
                ).values('topic'))
            ).order_by('level', 'order')[:3]
            
            for topic in not_started:
                recommendations.append({
                    'type': 'new_topic',
                    'title': f"Start: {topic.title}",
                    'description': f"Learn {topic.title} at {topic.level} level",
                    'topic_id': topic.id
                })
        
        response_data = {
            'total_topics': total_topics,
            'completed_topics': progress_data['completed'] or 0,
            'in_progress_topics': progress_data['in_progress'] or 0,
            'not_started_topics': progress_data['not_started'] or 0,
            'overall_percentage': overall_percentage,
            'by_level': level_progress,
            'strengths': strengths,
            'weaknesses': weaknesses,
            'recent_activity': recent_data,
            'recommendations': recommendations,
            'stats': GrammarUserStatsSerializer(stats).data
        }
        
        serializer = GrammarProgressDetailSerializer(response_data)
        return Response(serializer.data)


class GrammarChatViewSet(viewsets.GenericViewSet):
    """ViewSet for Grammar Chat Assistant."""
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=False, methods=['post'])
    def start_session(self, request):
        """Start a new chat session."""
        topic_id = request.data.get('topic_id')
        
        topic = None
        if topic_id:
            try:
                topic = GrammarTopic.objects.get(id=topic_id)
            except GrammarTopic.DoesNotExist:
                return Response(
                    {'error': 'Invalid topic'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # Create new session
        session = GrammarChatSession.objects.create(
            user=request.user,
            topic=topic
        )
        
        # Add welcome message
        welcome_message = {
            'role': 'assistant',
            'content': f"Hi! I'm your Grammar Assistant. How can I help you{' with ' + topic.title if topic else ''} today?",
            'timestamp': timezone.now().isoformat()
        }
        session.messages = [welcome_message]
        session.save()
        
        serializer = GrammarChatSessionSerializer(session)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'], url_path='message/(?P<session_id>[^/.]+)')
    def send_message(self, request, session_id=None):
        """Send a message in chat session."""
        try:
            session = GrammarChatSession.objects.get(
                session_id=session_id,
                user=request.user,
                is_active=True
            )
        except GrammarChatSession.DoesNotExist:
            return Response(
                {'error': 'Invalid chat session'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = GrammarChatMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        user_message = {
            'role': 'user',
            'content': serializer.validated_data['message'],
            'timestamp': timezone.now().isoformat()
        }
        
        # Add user message
        session.messages.append(user_message)
        
        # Generate AI response (simple logic for now)
        ai_response = self._generate_ai_response(
            serializer.validated_data['message'],
            session.topic
        )
        
        assistant_message = {
            'role': 'assistant',
            'content': ai_response,
            'timestamp': timezone.now().isoformat()
        }
        
        session.messages.append(assistant_message)
        session.save()
        
        return Response({
            'message': assistant_message,
            'session': GrammarChatSessionSerializer(session).data
        })
    
    def _generate_ai_response(self, message, topic):
        """Generate AI response for grammar help."""
        message_lower = message.lower()
        
        # Simple rule-based responses
        if 'difference' in message_lower and 'present' in message_lower:
            return """Great question! Here's the difference between Present Simple and Present Continuous:

📘 Present Simple:
- Habits & routines
- General truths  
- Permanent situations
Example: I work in a bank.

📙 Present Continuous:
- Happening right now
- Temporary situations
- Future arrangements
Example: I am working on a project.

Key difference: Simple = regular/permanent, Continuous = temporary/now

Would you like more examples?"""
        
        elif 'check' in message_lower or 'correct' in message_lower:
            return """I'd be happy to check your sentence! Please share the sentence you'd like me to review, and I'll help you identify any grammar errors and explain how to fix them."""
        
        elif 'explain' in message_lower:
            if topic:
                return f"I can help explain {topic.title}! What specific aspect would you like to understand better? For example:\n\n• When to use it\n• How to form it\n• Common mistakes\n• Examples"
            else:
                return "I can explain any grammar topic! What would you like to learn about? For example: 'Explain Present Perfect' or 'Tell me about articles'"
        
        elif 'example' in message_lower:
            return """I'd be happy to provide examples! Could you tell me which grammar topic you'd like examples for? For instance:\n\n• Tenses (Present Simple, Past Perfect, etc.)\n• Articles (a, an, the)\n• Prepositions (in, on, at)\n• Modal verbs (can, should, must)"""
        
        else:
            return """I'm here to help with grammar! I can:\n\n📚 Explain grammar topics\n✅ Check your sentences\n💡 Give you examples\n🎯 Answer specific questions\n\nWhat would you like help with?"""
    
    @action(detail=False, methods=['get'])
    def sessions(self, request):
        """Get user's chat sessions."""
        sessions = GrammarChatSession.objects.filter(
            user=request.user
        ).order_by('-updated_at')
        
        serializer = GrammarChatSessionSerializer(sessions, many=True)
        return Response(serializer.data)
