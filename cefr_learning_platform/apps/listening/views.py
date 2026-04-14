"""
Views for listening practice module.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum
from django.shortcuts import get_object_or_404
from django.core.files.storage import default_storage
from django.http import HttpResponse
import json

from .models import (
    Podcast, PodcastRating, ListeningSession, DictationExercise, DictationAttempt,
    AccentTraining, AccentQuiz, ListeningComprehension, ComprehensionQuestion,
    ComprehensionAttempt, VocabularyFromListening, ListeningProgress
)
from .serializers import (
    PodcastSerializer, PodcastListSerializer, PodcastRatingSerializer, ListeningSessionSerializer,
    DictationExerciseSerializer, DictationAttemptSerializer, AccentTrainingSerializer,
    AccentQuizSerializer, ListeningComprehensionSerializer, ComprehensionQuestionSerializer,
    ComprehensionAttemptSerializer, VocabularyFromListeningSerializer, ListeningProgressSerializer,
    CreatePodcastRatingSerializer, StartListeningSessionSerializer, UpdateListeningSessionSerializer,
    DictationAttemptCreateSerializer, AccentQuizCreateSerializer, ComprehensionAttemptCreateSerializer,
    ComprehensionAttemptUpdateSerializer, VocabularyReviewSerializer, PodcastSearchSerializer,
    ListeningStatsSerializer, ListeningRecommendationSerializer, ListeningChallengeSerializer,
    ListeningSessionAnalyticsSerializer, VocabularyProgressSerializer, AccentTrainingProgressSerializer,
    ListeningGoalSerializer, ListeningFeedbackSerializer, ListeningBookmarkSerializer, ListeningNoteSerializer
)


class PodcastListView(generics.ListAPIView):
    """Podcast list view with search and filtering."""
    serializer_class = PodcastListSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = Podcast.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        topic = self.request.query_params.get('topic')
        accent = self.request.query_params.get('accent')
        min_rating = self.request.query_params.get('min_rating')
        has_transcript = self.request.query_params.get('has_transcript')
        is_featured = self.request.query_params.get('is_featured')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if topic:
            queryset = queryset.filter(topic=topic)
        
        if accent:
            queryset = queryset.filter(accent=accent)
        
        if min_rating:
            queryset = queryset.filter(average_rating__gte=min_rating)
        
        if has_transcript:
            queryset = queryset.filter(has_transcript=has_transcript.lower() == 'true')
        
        if is_featured:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')
        
        return queryset.order_by('-average_rating', '-created_at')


class PodcastDetailView(generics.RetrieveAPIView):
    """Podcast detail view."""
    serializer_class = PodcastSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return Podcast.objects.filter(is_active=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Get podcast details and increment play count."""
        podcast = self.get_object()
        podcast.play_count += 1
        podcast.save(update_fields=['play_count'])
        
        return super().retrieve(request, *args, **kwargs)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def rate_podcast(request, podcast_id):
    """Rate a podcast."""
    podcast = get_object_or_404(Podcast, id=podcast_id)
    
    serializer = CreatePodcastRatingSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Create or update rating
    rating, created = PodcastRating.objects.update_or_create(
        user=request.user,
        podcast=podcast,
        defaults={
            'rating': serializer.validated_data['rating'],
            'review': serializer.validated_data.get('review', '')
        }
    )
    
    if not created:
        # Update existing rating
        rating.rating = serializer.validated_data['rating']
        rating.review = serializer.validated_data.get('review', '')
        rating.save()
    
    # Update podcast's average rating
    podcast.update_rating()
    
    return Response({
        'message': 'Rating saved successfully',
        'rating': rating.rating,
        'average_rating': podcast.average_rating
    })


class ListeningSessionListView(generics.ListCreateAPIView):
    """Listening session list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return StartListeningSessionSerializer
        return ListeningSessionSerializer
    
    def get_queryset(self):
        return ListeningSession.objects.filter(
            user=self.request.user
        ).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create listening session."""
        podcast_id = serializer.validated_data['podcast_id']
        podcast = get_object_or_404(Podcast, id=podcast_id)
        
        session = serializer.save(
            user=self.request.user,
            podcast=podcast,
            start_time=timezone.now()
        )
        
        return session


class ListeningSessionDetailView(generics.RetrieveUpdateAPIView):
    """Listening session detail view."""
    serializer_class = ListeningSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ListeningSession.objects.filter(user=self.request.user)
    
    def update(self, request, *args, **kwargs):
        """Update listening session."""
        session = self.get_object()
        serializer = UpdateListeningSessionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update session
        for field, value in serializer.validated_data.items():
            if hasattr(session, field):
                setattr(session, field, value)
        
        # End session if completed
        if serializer.validated_data.get('is_completed'):
            session.end_session()
        
        return Response(ListeningSessionSerializer(session).data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def end_listening_session(request, session_id):
    """End a listening session."""
    session = get_object_or_404(
        ListeningSession,
        id=session_id,
        user=request.user
    )
    
    session.end_session()
    
    # Update user progress
    progress, created = ListeningProgress.objects.get_or_create(user=request.user)
    progress.total_listening_time += session.duration_seconds // 60
    
    if session.is_completed:
        progress.podcasts_completed += 1
    
    progress.update_streak()
    progress.save()
    
    return Response({
        'message': 'Session ended successfully',
        'duration_seconds': session.duration_seconds,
        'completion_percentage': session.completion_percentage
    })


class DictationExerciseListView(generics.ListAPIView):
    """Dictation exercise list view."""
    serializer_class = DictationExerciseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = DictationExercise.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        difficulty = self.request.query_params.get('difficulty')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        
        return queryset.order_by('-created_at')


class DictationExerciseDetailView(generics.RetrieveAPIView):
    """Dictation exercise detail view."""
    serializer_class = DictationExerciseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return DictationExercise.objects.filter(is_active=True)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def attempt_dictation(request):
    """Attempt a dictation exercise."""
    serializer = DictationAttemptCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    exercise = get_object_or_404(DictationExercise, id=serializer.validated_data['exercise_id'])
    
    # Create attempt
    attempt = DictationAttempt.objects.create(
        user=request.user,
        exercise=exercise,
        user_text=serializer.validated_data['user_text'],
        time_taken_seconds=serializer.validated_data['time_taken_seconds'],
        replays_used=serializer.validated_data['replays_used']
    )
    
    # Calculate accuracy
    attempt.calculate_accuracy()
    
    # Update exercise statistics
    exercise.attempts_count += 1
    exercise.update_average_score()
    
    # Update user progress
    progress, created = ListeningProgress.objects.get_or_create(user=request.user)
    progress.dictation_attempts += 1
    progress.update_average_scores()
    progress.update_streak()
    progress.save()
    
    return Response(DictationAttemptSerializer(attempt).data)


class AccentTrainingListView(generics.ListAPIView):
    """Accent training list view."""
    serializer_class = AccentTrainingSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = AccentTraining.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        category = self.request.query_params.get('category')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if category:
            queryset = queryset.filter(category=category)
        
        return queryset.order_by('-created_at')


class AccentTrainingDetailView(generics.RetrieveAPIView):
    """Accent training detail view."""
    serializer_class = AccentTrainingSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return AccentTraining.objects.filter(is_active=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Get accent training and increment usage."""
        training = self.get_object()
        training.increment_usage()
        
        return super().retrieve(request, *args, **kwargs)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def attempt_accent_quiz(request):
    """Attempt an accent identification quiz."""
    serializer = AccentQuizCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    training = get_object_or_404(AccentTraining, id=serializer.validated_data['training_id'])
    
    # Create quiz attempt
    quiz = AccentQuiz.objects.create(
        user=request.user,
        training=training,
        played_accent=serializer.validated_data['played_accent'],
        user_guess=serializer.validated_data['user_guess'],
        is_correct=serializer.validated_data['played_accent'] == serializer.validated_data['user_guess']
    )
    
    # Update user progress
    progress, created = ListeningProgress.objects.get_or_create(user=request.user)
    progress.update_average_scores()
    progress.save()
    
    return Response(AccentQuizSerializer(quiz).data)


class ListeningComprehensionListView(generics.ListAPIView):
    """Listening comprehension list view."""
    serializer_class = ListeningComprehensionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = ListeningComprehension.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        test_type = self.request.query_params.get('test_type')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if test_type:
            queryset = queryset.filter(test_type=test_type)
        
        return queryset.order_by('-created_at')


class ListeningComprehensionDetailView(generics.RetrieveAPIView):
    """Listening comprehension detail view."""
    serializer_class = ListeningComprehensionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ListeningComprehension.objects.filter(is_active=True)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def comprehension_questions(request, test_id):
    """Get questions for comprehension test."""
    test = get_object_or_404(ListeningComprehension, id=test_id, is_active=True)
    
    questions = test.questions.all()
    serializer = ComprehensionQuestionSerializer(questions, many=True)
    
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def start_comprehension_test(request, test_id):
    """Start a comprehension test."""
    test = get_object_or_404(ListeningComprehension, id=test_id, is_active=True)
    
    # Create attempt
    attempt = ComprehensionAttempt.objects.create(
        user=request.user,
        test=test,
        started_at=timezone.now()
    )
    
    return Response({
        'attempt_id': attempt.id,
        'test_id': test.id,
        'started_at': attempt.started_at
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def submit_comprehension_test(request, attempt_id):
    """Submit a comprehension test."""
    attempt = get_object_or_404(
        ComprehensionAttempt,
        id=attempt_id,
        user=request.user
    )
    
    serializer = ComprehensionAttemptCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Update attempt
    attempt.answers = serializer.validated_data['answers']
    attempt.time_taken_minutes = serializer.validated_data['time_taken_minutes']
    attempt.completed_at = timezone.now()
    
    # Calculate score
    attempt.calculate_score()
    
    # Update test statistics
    test = attempt.test
    test.attempts_count += 1
    test.update_average_score()
    
    # Update user progress
    progress, created = ListeningProgress.objects.get_or_create(user=request.user)
    progress.comprehension_tests += 1
    progress.update_average_scores()
    progress.update_streak()
    progress.save()
    
    return Response(ComprehensionAttemptSerializer(attempt).data)


class VocabularyFromListeningListView(generics.ListAPIView):
    """Vocabulary from listening list view."""
    serializer_class = VocabularyFromListeningSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return VocabularyFromListening.objects.filter(
            user=self.request.user
        ).order_by('-created_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_vocabulary(request, vocabulary_id):
    """Review vocabulary word."""
    vocabulary = get_object_or_404(
        VocabularyFromListening,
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
def listening_stats(request):
    """Get user's listening statistics."""
    user = request.user
    
    # Get listening progress
    progress, created = ListeningProgress.objects.get_or_create(user=user)
    
    # Calculate additional stats
    sessions = ListeningSession.objects.filter(user=user)
    total_sessions = sessions.count()
    total_time = sessions.aggregate(total=Sum('duration_seconds'))['total'] or 0
    average_duration = total_time / total_sessions if total_sessions > 0 else 0
    
    completed_sessions = sessions.filter(is_completed=True).count()
    completion_rate = (completed_sessions / total_sessions * 100) if total_sessions > 0 else 0
    
    # Get favorite accent and topic
    favorite_accent = sessions.values('podcast__accent').annotate(
        count=Count('podcast__accent')
    ).order_by('-count').first()
    
    favorite_topic = sessions.values('podcast__topic').annotate(
        count=Count('podcast__topic')
    ).order_by('-count').first()
    
    # Get vocabulary count
    vocabulary_count = VocabularyFromListening.objects.filter(user=user).count()
    
    data = {
        'total_listening_time': progress.total_listening_time,
        'podcasts_completed': progress.podcasts_completed,
        'average_session_duration': average_duration,
        'current_streak_days': progress.current_streak_days,
        'favorite_accent': favorite_accent['podcast__accent'] if favorite_accent else '',
        'favorite_topic': favorite_topic['podcast__topic'] if favorite_topic else '',
        'average_dictation_score': progress.average_dictation_score,
        'average_comprehension_score': progress.average_comprehension_score,
        'vocabulary_words_learned': vocabulary_count,
        'current_level': progress.current_level,
        'level_progress': progress.level_progress
    }
    
    serializer = ListeningStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def podcast_search(request):
    """Search podcasts."""
    serializer = PodcastSearchSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)
    
    queryset = Podcast.objects.filter(is_active=True)
    
    # Apply search filters
    if serializer.validated_data.get('query'):
        query = serializer.validated_data['query']
        queryset = queryset.filter(
            Q(title__icontains=query) |
            Q(description__icontains=query) |
            Q(host__icontains=query)
        )
    
    if serializer.validated_data.get('level'):
        queryset = queryset.filter(level=serializer.validated_data['level'])
    
    if serializer.validated_data.get('topic'):
        queryset = queryset.filter(topic=serializer.validated_data['topic'])
    
    if serializer.validated_data.get('accent'):
        queryset = queryset.filter(accent=serializer.validated_data['accent'])
    
    if serializer.validated_data.get('min_rating'):
        queryset = queryset.filter(average_rating__gte=serializer.validated_data['min_rating'])
    
    if serializer.validated_data.get('has_transcript'):
        queryset = queryset.filter(has_transcript=serializer.validated_data['has_transcript'])
    
    if serializer.validated_data.get('is_featured'):
        queryset = queryset.filter(is_featured=serializer.validated_data['is_featured'])
    
    # Pagination
    page = serializer.validated_data.get('page', 1)
    page_size = serializer.validated_data.get('page_size', 20)
    offset = (page - 1) * page_size
    
    total_count = queryset.count()
    podcasts = queryset[offset:offset + page_size]
    
    serializer = PodcastListSerializer(podcasts, many=True)
    
    return Response({
        'podcasts': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def listening_recommendations(request):
    """Get personalized listening recommendations."""
    user = request.user
    
    # Get user's current level and preferences
    progress, created = ListeningProgress.objects.get_or_create(user=user)
    current_level = progress.current_level
    
    # Get recommendations based on level
    podcasts = Podcast.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-average_rating')[:5]
    
    dictation_exercises = DictationExercise.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-average_score')[:3]
    
    comprehension_tests = ListeningComprehension.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-average_score')[:3]
    
    accent_training = AccentTraining.objects.filter(
        level=current_level,
        is_active=True
    ).order_by('-usage_count')[:3]
    
    data = {
        'podcasts': PodcastListSerializer(podcasts, many=True).data,
        'dictation_exercises': DictationExerciseSerializer(dictation_exercises, many=True).data,
        'comprehension_tests': ListeningComprehensionSerializer(comprehension_tests, many=True).data,
        'accent_training': AccentTrainingSerializer(accent_training, many=True).data,
        'personalized': True,
        'based_on_level': True,
        'based_on_interests': False  # Would be based on user's listening history
    }
    
    serializer = ListeningRecommendationSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def listening_progress(request):
    """Get user's listening progress."""
    progress, created = ListeningProgress.objects.get_or_create(user=request.user)
    
    serializer = ListeningProgressSerializer(progress)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def listening_challenges(request):
    """Get listening challenges."""
    user = request.user
    progress, created = ListeningProgress.objects.get_or_create(user=user)
    
    # Create mock challenges
    challenges = [
        {
            'challenge_type': 'Daily Listening',
            'description': 'Listen for 30 minutes daily',
            'target_minutes': 30,
            'target_podcasts': 1,
            'target_score': 80.0,
            'reward_coins': 50,
            'progress_percentage': (progress.total_listening_time % 30) / 30 * 100
        },
        {
            'challenge_type': 'Weekly Goal',
            'description': 'Complete 5 podcasts this week',
            'target_minutes': 150,
            'target_podcasts': 5,
            'target_score': 85.0,
            'reward_coins': 200,
            'progress_percentage': min(100, (progress.podcasts_completed % 5) / 5 * 100)
        },
        {
            'challenge_type': 'Accuracy Master',
            'description': 'Achieve 90% accuracy in dictation',
            'target_minutes': 0,
            'target_podcasts': 0,
            'target_score': 90.0,
            'reward_coins': 150,
            'progress_percentage': min(100, progress.average_dictation_score / 90 * 100)
        }
    ]
    
    serializer = ListeningChallengeSerializer(challenges, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def listening_analytics(request):
    """Get listening session analytics."""
    user = request.user
    
    sessions = ListeningSession.objects.filter(user=user)
    
    # Calculate analytics
    session_count = sessions.count()
    total_time = sessions.aggregate(total=Sum('duration_seconds'))['total'] or 0
    average_duration = total_time / session_count if session_count > 0 else 0
    
    completed_sessions = sessions.filter(is_completed=True).count()
    completion_rate = (completed_sessions / session_count * 100) if session_count > 0 else 0
    
    # Preferred playback speed
    avg_speed = sessions.aggregate(avg=Avg('playback_speed'))['avg'] or 1.0
    
    # Most listened time of day
    time_distribution = {}
    for session in sessions:
        hour = session.start_time.hour
        time_distribution[hour] = time_distribution.get(hour, 0) + 1
    
    most_listened_hour = max(time_distribution.items(), key=lambda x: x[1])[0] if time_distribution else 12
    
    data = {
        'session_count': session_count,
        'total_time': total_time,
        'average_duration': average_duration,
        'completion_rate': completion_rate,
        'preferred_speed': avg_speed,
        'most_listened_time': f"{most_listened_hour}:00",
        'improvement_rate': 0.0  # Would calculate from historical data
    }
    
    serializer = ListeningSessionAnalyticsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def vocabulary_progress(request):
    """Get vocabulary learning progress."""
    user = request.user
    
    vocabulary = VocabularyFromListening.objects.filter(user=user)
    
    total_words = vocabulary.count()
    mastered_words = vocabulary.filter(mastery_level__gte=0.8).count()
    in_progress_words = vocabulary.filter(mastery_level__gte=0.3, mastery_level__lt=0.8).count()
    new_words = vocabulary.filter(mastery_level__lt=0.3).count()
    
    # Mastery distribution
    mastery_ranges = {
        '0-20%': vocabulary.filter(mastery_level__lt=0.2).count(),
        '20-40%': vocabulary.filter(mastery_level__gte=0.2, mastery_level__lt=0.4).count(),
        '40-60%': vocabulary.filter(mastery_level__gte=0.4, mastery_level__lt=0.6).count(),
        '60-80%': vocabulary.filter(mastery_level__gte=0.6, mastery_level__lt=0.8).count(),
        '80-100%': vocabulary.filter(mastery_level__gte=0.8).count(),
    }
    
    # Recent words
    recent_words = vocabulary.order_by('-created_at')[:5]
    
    data = {
        'total_words': total_words,
        'mastered_words': mastered_words,
        'in_progress_words': in_progress_words,
        'new_words': new_words,
        'mastery_distribution': mastery_ranges,
        'recent_words': VocabularyFromListeningSerializer(recent_words, many=True).data
    }
    
    serializer = VocabularyProgressSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def accent_training_progress(request):
    """Get accent training progress."""
    user = request.user
    
    quizzes = AccentQuiz.objects.filter(user=user)
    
    total_quizzes = quizzes.count()
    correct_identifications = quizzes.filter(is_correct=True).count()
    accuracy = (correct_identifications / total_quizzes * 100) if total_quizzes > 0 else 0
    
    # Accent performance
    accent_performance = {}
    for accent_choice, accent_name in AccentTraining.ACCENT_CHOICES:
        accent_quizzes = quizzes.filter(played_accent=accent_choice)
        correct = accent_quizzes.filter(is_correct=True).count()
        total = accent_quizzes.count()
        accent_performance[accent_name] = {
            'correct': correct,
            'total': total,
            'accuracy': (correct / total * 100) if total > 0 else 0
        }
    
    # Find strongest and weakest accents
    strongest_accent = max(accent_performance.items(), key=lambda x: x[1]['accuracy'])[0] if accent_performance else ''
    weakest_accent = min(accent_performance.items(), key=lambda x: x[1]['accuracy'])[0] if accent_performance else ''
    
    data = {
        'total_quizzes': total_quizzes,
        'correct_identifications': correct_identifications,
        'accuracy_percentage': accuracy,
        'strongest_accent': strongest_accent,
        'weakest_accent': weakest_accent,
        'improvement_trend': 0.0  # Would calculate from historical data
    }
    
    serializer = AccentTrainingProgressSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def listening_goals(request):
    """Get listening goals and progress."""
    user = request.user
    progress, created = ListeningProgress.objects.get_or_create(user=user)
    
    # Set default goals
    daily_goal = 30  # minutes
    weekly_goal = 150  # minutes
    monthly_goal = 600  # minutes
    
    # Calculate progress
    today = timezone.now().date()
    today_time = ListeningSession.objects.filter(
        user=user,
        start_time__date=today
    ).aggregate(total=Sum('duration_seconds'))['total'] or 0
    
    this_week = ListeningSession.objects.filter(
        user=user,
        start_time__date__gte=today - timezone.timedelta(days=7)
    ).aggregate(total=Sum('duration_seconds'))['total'] or 0
    
    this_month = ListeningSession.objects.filter(
        user=user,
        start_time__date__gte=today - timezone.timedelta(days=30)
    ).aggregate(total=Sum('duration_seconds'))['total'] or 0
    
    daily_progress = (today_time / 60 / daily_goal) * 100
    weekly_progress = (this_week / 60 / weekly_goal) * 100
    monthly_progress = (this_month / 60 / monthly_goal) * 100
    
    data = {
        'daily_goal_minutes': daily_goal,
        'weekly_goal_minutes': weekly_goal,
        'monthly_goal_minutes': monthly_goal,
        'current_progress': daily_progress,
        'goal_completion_percentage': daily_progress,
        'streak_days': progress.current_streak_days,
        'next_milestone': 'Weekly Goal' if daily_progress >= 100 else 'Daily Goal'
    }
    
    serializer = ListeningGoalSerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def listening_feedback(request):
    """Submit feedback on listening content."""
    serializer = ListeningFeedbackSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Store feedback (in real implementation)
    feedback_data = {
        'user': request.user.id,
        'session_id': serializer.validated_data['session_id'],
        'difficulty_rating': serializer.validated_data['difficulty_rating'],
        'clarity_rating': serializer.validated_data['clarity_rating'],
        'content_rating': serializer.validated_data['content_rating'],
        'feedback_text': serializer.validated_data.get('feedback_text', ''),
        'suggestions': serializer.validated_data.get('suggestions', []),
        'created_at': timezone.now()
    }
    
    return Response({
        'message': 'Feedback submitted successfully',
        'feedback_id': uuid.uuid4()
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def download_podcast(request, podcast_id):
    """Download podcast audio."""
    podcast = get_object_or_404(Podcast, id=podcast_id)
    
    try:
        file_handle = default_storage.open(podcast.audio_file.path, 'rb')
        response = HttpResponse(file_handle.read(), content_type='audio/mpeg')
        response['Content-Disposition'] = f'attachment; filename="{podcast.title}.mp3"'
        
        # Increment download count
        podcast.download_count += 1
        podcast.save(update_fields=['download_count'])
        
        return response
    except Exception as e:
        return Response(
            {'error': 'File not found'},
            status=status.HTTP_404_NOT_FOUND
        )
