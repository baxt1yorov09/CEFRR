"""
Views for writing practice module.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
import json

from .models import (
    WritingPrompt, WritingTemplate, WritingAttempt, GrammarCorrection,
    WritingReview, WritingProgress, WritingChallenge, UserChallengeProgress,
    WritingVocabulary, WritingFeedback, WritingStreak
)
from .serializers import (
    WritingPromptSerializer, WritingTemplateSerializer, WritingAttemptSerializer,
    GrammarCorrectionSerializer, WritingReviewSerializer, WritingProgressSerializer,
    WritingChallengeSerializer, UserChallengeProgressSerializer,
    WritingVocabularySerializer, WritingFeedbackSerializer, WritingStreakSerializer,
    CreateWritingAttemptSerializer, UpdateWritingAttemptSerializer,
    SubmitForReviewSerializer, CreateWritingReviewSerializer,
    GrammarCorrectionReviewSerializer, WritingPromptSearchSerializer,
    WritingStatsSerializer, WritingRecommendationSerializer,
    WritingAnalyticsSerializer, WritingGoalSerializer,
    ChallengeParticipationSerializer, UpdateChallengeProgressSerializer,
    VocabularyReviewSerializer, WritingTemplateSearchSerializer,
    WritingFeedbackRequestSerializer, WritingComparisonSerializer,
    WritingExportSerializer
)


class WritingPromptListView(generics.ListAPIView):
    """Writing prompt list view with search and filtering."""
    serializer_class = WritingPromptSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = WritingPrompt.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        prompt_type = self.request.query_params.get('prompt_type')
        min_words = self.request.query_params.get('min_words')
        has_time_limit = self.request.query_params.get('has_time_limit')
        is_featured = self.request.query_params.get('is_featured')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if prompt_type:
            queryset = queryset.filter(prompt_type=prompt_type)
        
        if min_words:
            queryset = queryset.filter(min_words__lte=min_words)
        
        if has_time_limit:
            queryset = queryset.filter(time_limit_minutes__isnull=has_time_limit.lower() == 'false')
        
        if is_featured:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')
        
        return queryset.order_by('-average_score', '-created_at')


class WritingPromptDetailView(generics.RetrieveAPIView):
    """Writing prompt detail view."""
    serializer_class = WritingPromptSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return WritingPrompt.objects.filter(is_active=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Get prompt details and increment usage."""
        prompt = self.get_object()
        prompt.usage_count += 1
        prompt.save(update_fields=['usage_count'])
        
        return super().retrieve(request, *args, **kwargs)


class WritingAttemptListView(generics.ListCreateAPIView):
    """Writing attempt list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateWritingAttemptSerializer
        return WritingAttemptSerializer
    
    def get_queryset(self):
        return WritingAttempt.objects.filter(
            user=self.request.user
        ).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create writing attempt."""
        prompt_id = serializer.validated_data['prompt_id']
        prompt = get_object_or_404(WritingPrompt, id=prompt_id)
        
        attempt = serializer.save(
            user=self.request.user,
            prompt=prompt
        )
        
        # Calculate word count
        attempt.calculate_word_count()
        
        # Update user progress
        progress, created = WritingProgress.objects.get_or_create(user=self.request.user)
        progress.total_attempts += 1
        progress.save(update_fields=['total_attempts'])
        
        return attempt


class WritingAttemptDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Writing attempt detail view."""
    serializer_class = WritingAttemptSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return WritingAttempt.objects.filter(user=self.request.user)
    
    def update(self, request, *args, **kwargs):
        """Update writing attempt."""
        attempt = self.get_object()
        serializer = UpdateWritingAttemptSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update fields
        for field, value in serializer.validated_data.items():
            if hasattr(attempt, field):
                setattr(attempt, field, value)
        
        # Recalculate word count
        attempt.calculate_word_count()
        
        return Response(WritingAttemptSerializer(attempt).data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def submit_for_review(request):
    """Submit writing attempt for AI review."""
    serializer = SubmitForReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    attempt = get_object_or_404(
        WritingAttempt,
        id=serializer.validated_data['attempt_id'],
        user=request.user
    )
    
    attempt.submit_for_review()
    
    # Generate AI feedback (mock implementation)
    feedback_data = generate_ai_feedback(attempt)
    
    # Create feedback record
    feedback = WritingFeedback.objects.create(
        attempt=attempt,
        **feedback_data
    )
    
    # Update attempt with scores
    attempt.overall_score = feedback_data.get('overall_score', 75.0)
    attempt.task_response_score = feedback_data.get('task_response_score', 80.0)
    attempt.coherence_score = feedback_data.get('coherence_score', 75.0)
    attempt.vocabulary_score = feedback_data.get('vocabulary_score', 70.0)
    attempt.grammar_score = feedback_data.get('grammar_score', 72.0)
    
    # Generate strengths and weaknesses
    attempt.strengths = feedback_data.get('strengths', [])
    attempt.weaknesses = feedback_data.get('weaknesses', [])
    attempt.suggestions = feedback_data.get('suggestions', [])
    attempt.detailed_feedback = feedback_data.get('detailed_feedback', '')
    
    attempt.complete_review()
    
    # Update user progress
    progress, created = WritingProgress.objects.get_or_create(user=request.user)
    progress.completed_attempts += 1
    progress.total_words_written += attempt.word_count
    progress.update_average_scores()
    progress.update_streak()
    progress.save()
    
    # Update prompt statistics
    attempt.prompt.attempts_count += 1
    attempt.prompt.update_average_score()
    
    # Create writing streak
    today = timezone.now().date()
    streak, created = WritingStreak.objects.get_or_create(
        user=request.user,
        date=today,
        defaults={
            'words_written': attempt.word_count,
            'attempts_made': 1,
            'time_spent_minutes': attempt.time_taken_minutes or 0
        }
    )
    
    if not created:
        streak.words_written += attempt.word_count
        streak.attempts_made += 1
        streak.save(update_fields=['words_written', 'attempts_made'])
    
    return Response({
        'message': 'Attempt submitted for review successfully',
        'feedback_id': feedback.id,
        'overall_score': attempt.overall_score
    })


def generate_ai_feedback(attempt):
    """Generate AI feedback for writing attempt (mock implementation)."""
    # Mock AI analysis
    base_score = 75.0
    
    # Adjust based on word count
    if attempt.word_count < attempt.prompt.min_words:
        base_score -= 10
    
    # Generate scores
    feedback_data = {
        'overall_score': base_score,
        'task_response_score': min(100, base_score + 5),
        'coherence_score': min(100, base_score),
        'vocabulary_score': min(100, base_score - 5),
        'grammar_score': min(100, base_score - 3),
        'readability_score': base_score,
        'complexity_score': base_score - 10,
        'fluency_score': base_score + 2,
        'strengths': [
            'Clear thesis statement',
            'Good paragraph structure',
            'Appropriate content for prompt'
        ],
        'weaknesses': [
            'Limited vocabulary range',
            'Some grammar errors',
            'Could use more transition words'
        ],
        'suggestions': [
            'Try using more varied sentence structures',
            'Incorporate more advanced vocabulary',
            'Add transition words between paragraphs'
        ],
        'detailed_feedback': f'Your essay shows good understanding of the topic. '
                           f'With a score of {base_score:.1f}/100, you are performing '
                           f'at a {attempt.prompt.level} level. Focus on improving '
                           f'vocabulary variety and grammar accuracy.',
        'sentence_analysis': {
            'average_sentence_length': 15.5,
            'sentence_count': 20,
            'complex_sentences': 8
        },
        'vocabulary_analysis': {
            'unique_words': 85,
            'advanced_words': 12,
            'repeated_words': 5
        },
        'grammar_analysis': {
            'errors_found': 3,
            'error_types': ['subject_verb_agreement', 'article_usage', 'preposition']
        },
        'structure_analysis': {
            'has_introduction': True,
            'has_body_paragraphs': True,
            'has_conclusion': True,
            'paragraph_count': 4
        }
    }
    
    return feedback_data


class GrammarCorrectionListView(generics.ListAPIView):
    """Grammar correction list view."""
    serializer_class = GrammarCorrectionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        attempt_id = self.kwargs.get('attempt_id')
        return GrammarCorrection.objects.filter(
            attempt_id=attempt_id,
            attempt__user=self.request.user
        ).order_by('-created_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_grammar_correction(request, correction_id):
    """Review grammar correction."""
    correction = get_object_or_404(
        GrammarCorrection,
        id=correction_id,
        attempt__user=request.user
    )
    
    serializer = GrammarCorrectionReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    if serializer.validated_data.get('is_correct'):
        correction.mark_learned()
    
    return Response({
        'message': 'Correction reviewed successfully',
        'is_learned': correction.is_learned
    })


class WritingTemplateListView(generics.ListAPIView):
    """Writing template list view."""
    serializer_class = WritingTemplateSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = WritingTemplate.objects.filter(is_active=True)
        
        # Apply filters
        template_type = self.request.query_params.get('template_type')
        level = self.request.query_params.get('level')
        
        if template_type:
            queryset = queryset.filter(template_type=template_type)
        
        if level:
            queryset = queryset.filter(level=level)
        
        return queryset.order_by('-usage_count')


class WritingTemplateDetailView(generics.RetrieveAPIView):
    """Writing template detail view."""
    serializer_class = WritingTemplateSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return WritingTemplate.objects.filter(is_active=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Get template and increment usage."""
        template = self.get_object()
        template.increment_usage()
        
        return super().retrieve(request, *args, **kwargs)


class WritingReviewListView(generics.ListCreateAPIView):
    """Writing review list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateWritingReviewSerializer
        return WritingReviewSerializer
    
    def get_queryset(self):
        attempt_id = self.kwargs.get('attempt_id')
        return WritingReview.objects.filter(
            attempt_id=attempt_id
        ).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create writing review."""
        attempt_id = self.kwargs.get('attempt_id')
        attempt = get_object_or_404(WritingAttempt, id=attempt_id)
        
        review = serializer.save(
            reviewer=self.request.user,
            attempt=attempt
        )
        
        return review


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_progress(request):
    """Get user's writing progress."""
    progress, created = WritingProgress.objects.get_or_create(user=request.user)
    
    serializer = WritingProgressSerializer(progress)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_stats(request):
    """Get user's writing statistics."""
    user = request.user
    
    # Get writing progress
    progress, created = WritingProgress.objects.get_or_create(user=user)
    
    # Calculate additional stats
    attempts = WritingAttempt.objects.filter(user=user)
    completed_attempts = attempts.filter(status='completed')
    
    total_words = attempts.aggregate(total=Sum('word_count'))['total'] or 0
    average_word_count = completed_attempts.aggregate(avg=Avg('word_count'))['avg'] or 0
    
    # Get favorite prompt type
    favorite_type = attempts.values('prompt__prompt_type').annotate(
        count=Count('prompt__prompt_type')
    ).order_by('-count').first()
    
    # Calculate improvement rate (mock)
    improvement_rate = 5.2  # Would calculate from historical data
    
    # Grammar accuracy
    total_corrections = GrammarCorrection.objects.filter(
        attempt__user=user
    ).count()
    total_words_with_corrections = attempts.filter(
        grammar_corrections__isnull=False
    ).count()
    
    grammar_accuracy = ((total_words - total_corrections) / total_words * 100) if total_words > 0 else 0
    
    data = {
        'total_attempts': attempts.count(),
        'completed_attempts': completed_attempts.count(),
        'total_words_written': total_words,
        'average_word_count': average_word_count,
        'average_score': progress.average_score,
        'current_streak_days': progress.current_streak_days,
        'favorite_prompt_type': favorite_type['prompt__prompt_type'] if favorite_type else '',
        'improvement_rate': improvement_rate,
        'grammar_accuracy': grammar_accuracy,
        'vocabulary_diversity': 0.75,  # Would calculate from vocabulary data
        'current_level': progress.current_level,
        'level_progress': progress.level_progress
    }
    
    serializer = WritingStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_challenges(request):
    """Get writing challenges."""
    challenges = WritingChallenge.objects.filter(is_active=True).order_by('-created_at')
    
    serializer = WritingChallengeSerializer(challenges, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def join_challenge(request):
    """Join writing challenge."""
    serializer = ChallengeParticipationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    challenge = get_object_or_404(WritingChallenge, id=serializer.validated_data['challenge_id'])
    
    progress, created = UserChallengeProgress.objects.get_or_create(
        user=request.user,
        challenge=challenge,
        defaults={
            'status': 'not_started'
        }
    )
    
    if created:
        progress.status = 'in_progress'
        progress.started_at = timezone.now()
        progress.save()
    
    return Response({
        'message': 'Challenge joined successfully',
        'status': progress.status
    })


class UserChallengeProgressListView(generics.ListAPIView):
    """User challenge progress list view."""
    serializer_class = UserChallengeProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserChallengeProgress.objects.filter(user=self.request.user).order_by('-updated_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_challenge_progress(request, progress_id):
    """Update challenge progress."""
    progress = get_object_or_404(
        UserChallengeProgress,
        id=progress_id,
        user=request.user
    )
    
    serializer = UpdateChallengeProgressSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Update progress
    for field, value in serializer.validated_data.items():
        if hasattr(progress, field):
            setattr(progress, field, value)
    
    # Check if challenge is completed
    challenge = progress.challenge
    total_target = 0
    current_progress = 0
    
    if challenge.target_attempts > 0:
        total_target = challenge.target_attempts
        current_progress = min(progress.attempts_completed, total_target)
    
    if challenge.target_words > 0:
        total_target = max(total_target, challenge.target_words)
        current_progress = max(current_progress, progress.words_written)
    
    if challenge.target_score > 0:
        total_target = max(total_target, challenge.target_score)
        current_progress = max(current_progress, progress.average_score)
    
    if challenge.target_days > 0:
        total_target = max(total_target, challenge.target_days)
        current_progress = max(current_progress, progress.days_completed)
    
    # Calculate progress percentage
    if total_target > 0:
        progress.progress_percentage = (current_progress / total_target) * 100
    
    # Check if completed
    if progress.progress_percentage >= 100 and not progress.completed:
        progress.status = 'completed'
        progress.completed_at = timezone.now()
        progress.save(update_fields=['progress_percentage', 'status', 'completed_at'])
    
    return Response(UserChallengeProgressSerializer(progress).data)


class WritingVocabularyListView(generics.ListAPIView):
    """Writing vocabulary list view."""
    serializer_class = WritingVocabularySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return WritingVocabulary.objects.filter(
            user=self.request.user
        ).order_by('-created_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_vocabulary(request, vocabulary_id):
    """Review vocabulary word."""
    vocabulary = get_object_or_404(
        WritingVocabulary,
        id=vocabulary_id,
        user=request.user
    )
    
    serializer = VocabularyReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    if serializer.validated_data.get('is_learned'):
        vocabulary.mastery_score = 1.0
        vocabulary.save(update_fields=['mastery_score'])
    else:
        vocabulary.increment_mastery(serializer.validated_data.get('increment', 0.1))
    
    return Response({
        'message': 'Vocabulary reviewed successfully',
        'mastery_score': vocabulary.mastery_score
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_recommendations(request):
    """Get personalized writing recommendations."""
    user = request.user
    
    # Get user's current level and progress
    progress, created = WritingProgress.objects.get_or_create(user=user)
    current_level = progress.current_level
    
    # Get recommendations based on level
    prompts = WritingPrompt.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-average_score')[:5]
    
    templates = WritingTemplate.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-usage_count')[:3]
    
    # Get next challenges
    available_challenges = WritingChallenge.objects.filter(
        is_active=True
    ).exclude(
        id__in=UserChallengeProgress.objects.filter(
            user=user,
            status='completed'
        ).values_list('challenge_id', flat=True)
    )[:3]
    
    data = {
        'prompts': WritingPromptSerializer(prompts, many=True).data,
        'templates': WritingTemplateSerializer(templates, many=True).data,
        'next_challenges': WritingChallengeSerializer(available_challenges, many=True).data,
        'personalized': True,
        'based_on_level': True,
        'based_on_performance': False  # Would be based on user's performance
    }
    
    serializer = WritingRecommendationSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_analytics(request):
    """Get writing analytics."""
    user = request.user
    
    attempts = WritingAttempt.objects.filter(user=user)
    
    # Writing frequency (last 30 days)
    frequency_data = {}
    for i in range(30):
        date = timezone.now().date() - timezone.timedelta(days=i)
        count = attempts.filter(started_at__date=date).count()
        frequency_data[str(date)] = count
    
    # Performance trends
    performance_data = []
    completed_attempts = attempts.filter(status='completed').order_by('created_at')
    for attempt in completed_attempts[:10]:  # Last 10 attempts
        performance_data.append({
            'date': attempt.created_at.date(),
            'score': attempt.overall_score or 0,
            'word_count': attempt.word_count
        })
    
    # Skill progression
    skill_data = {
        'grammar': progress.average_grammar_score,
        'vocabulary': progress.average_vocabulary_score,
        'coherence': progress.coherence_skill,
        'task_response': progress.task_response_skill
    }
    
    # Common errors
    error_data = {}
    corrections = GrammarCorrection.objects.filter(attempt__user=user)
    for error_type, count in corrections.values_list('error_type').annotate(count=Count('error_type')):
        error_data[error_type] = count
    
    # Vocabulary growth
    vocab_data = []
    vocabulary = WritingVocabulary.objects.filter(user=user).order_by('created_at')
    for i in range(0, len(vocabulary), 10):  # Group by 10s
        vocab_data.append({
            'date': vocabulary[i].created_at.date() if i < len(vocabulary) else timezone.now().date(),
            'total_words': i + 10
        })
    
    data = {
        'writing_frequency': frequency_data,
        'performance_trends': performance_data,
        'skill_progression': skill_data,
        'common_errors': error_data,
        'vocabulary_growth': vocab_data,
        'time_distribution': {
            'morning': 25,
            'afternoon': 45,
            'evening': 30
        },
        'improvement_areas': ['Vocabulary diversity', 'Sentence structure variation'],
        'strengths': ['Clear organization', 'Good content development']
    }
    
    serializer = WritingAnalyticsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_goals(request):
    """Get writing goals and progress."""
    user = request.user
    progress, created = WritingProgress.objects.get_or_create(user=user)
    
    # Set default goals
    daily_word_goal = 200
    weekly_attempt_goal = 3
    monthly_score_goal = 80.0
    
    # Calculate progress
    today = timezone.now().date()
    today_words = WritingStreak.objects.filter(
        user=user,
        date=today
    ).aggregate(total=Sum('words_written'))['total'] or 0
    
    this_week_attempts = attempts.filter(
        started_at__date__gte=today - timezone.timedelta(days=7)
    ).count()
    
    this_month_score = attempts.filter(
        started_at__date__gte=today - timezone.timedelta(days=30),
        status='completed'
    ).aggregate(avg=Avg('overall_score'))['avg'] or 0
    
    daily_progress = (today_words / daily_word_goal) * 100
    weekly_progress = (this_week_attempts / weekly_attempt_goal) * 100
    monthly_progress = (this_month_score / monthly_score_goal) * 100
    
    data = {
        'daily_word_goal': daily_word_goal,
        'weekly_attempt_goal': weekly_attempt_goal,
        'monthly_score_goal': monthly_score_goal,
        'current_progress': daily_progress,
        'goal_completion_percentage': daily_progress,
        'streak_days': progress.current_streak_days,
        'next_milestone': 'Weekly Goal' if daily_progress >= 100 else 'Daily Goal'
    }
    
    serializer = WritingGoalSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def writing_streaks(request):
    """Get writing streaks."""
    user = request.user
    
    streaks = WritingStreak.objects.filter(user=user).order_by('-date')[:30]
    
    serializer = WritingStreakSerializer(streaks, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def prompt_search(request):
    """Search writing prompts."""
    serializer = WritingPromptSearchSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)
    
    queryset = WritingPrompt.objects.filter(is_active=True)
    
    # Apply search filters
    if serializer.validated_data.get('query'):
        query = serializer.validated_data['query']
        queryset = queryset.filter(
            Q(title__icontains=query) |
            Q(description__icontains=query) |
            Q(instructions__icontains=query)
        )
    
    if serializer.validated_data.get('level'):
        queryset = queryset.filter(level=serializer.validated_data['level'])
    
    if serializer.validated_data.get('prompt_type'):
        queryset = queryset.filter(prompt_type=serializer.validated_data['prompt_type'])
    
    if serializer.validated_data.get('min_words'):
        queryset = queryset.filter(min_words__lte=serializer.validated_data['min_words'])
    
    if serializer.validated_data.get('max_words'):
        queryset = queryset.filter(max_words__gte=serializer.validated_data['max_words'])
    
    if serializer.validated_data.get('has_time_limit'):
        queryset = queryset.filter(time_limit_minutes__isnull=serializer.validated_data['has_time_limit'])
    
    if serializer.validated_data.get('is_featured'):
        queryset = queryset.filter(is_featured=serializer.validated_data['is_featured'])
    
    # Pagination
    page = serializer.validated_data.get('page', 1)
    page_size = serializer.validated_data.get('page_size', 20)
    offset = (page - 1) * page_size
    
    total_count = queryset.count()
    prompts = queryset[offset:offset + page_size]
    
    serializer = WritingPromptSerializer(prompts, many=True)
    
    return Response({
        'prompts': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def template_search(request):
    """Search writing templates."""
    serializer = WritingTemplateSearchSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)
    
    queryset = WritingTemplate.objects.filter(is_active=True)
    
    # Apply filters
    if serializer.validated_data.get('template_type'):
        queryset = queryset.filter(template_type=serializer.validated_data['template_type'])
    
    if serializer.validated_data.get('level'):
        queryset = queryset.filter(level=serializer.validated_data['level'])
    
    # Pagination
    page = serializer.validated_data.get('page', 1)
    page_size = serializer.validated_data.get('page_size', 20)
    offset = (page - 1) * page_size
    
    total_count = queryset.count()
    templates = queryset[offset:offset + page_size]
    
    serializer = WritingTemplateSerializer(templates, many=True)
    
    return Response({
        'templates': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })
