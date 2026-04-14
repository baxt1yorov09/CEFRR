"""
Views for reading practice app with interactive articles.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, F, Sum
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Article, UserReadingProgress, VocabularyHighlight, ComprehensionQuestion,
    UserQuestionAnswer, ReadingChallenge, UserReadingChallenge, ReadingGoal, ReadingStats
)
from .serializers import (
    ArticleSerializer, ArticleDetailSerializer, UserReadingProgressSerializer,
    VocabularyHighlightSerializer, ComprehensionQuestionSerializer,
    UserQuestionAnswerSerializer, ReadingChallengeSerializer, UserReadingChallengeSerializer,
    ReadingGoalSerializer, ReadingStatsSerializer, ReadingProgressUpdateSerializer,
    QuestionAnswerSerializer, ReadingStatsSummarySerializer
)


class ArticleListView(generics.ListAPIView):
    """List available articles."""
    serializer_class = ArticleSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = Article.objects.filter(is_published=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by type
        article_type = self.request.query_params.get('type')
        if article_type:
            queryset = queryset.filter(article_type=article_type)
        
        # Filter by topics
        topics = self.request.query_params.get('topics')
        if topics:
            topic_list = topics.split(',')
            queryset = queryset.filter(topics__contains=topic_list)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(subtitle__icontains=search) |
                Q(summary__icontains=search) |
                Q(content__icontains=search)
            )
        
        # Sort
        sort_by = self.request.query_params.get('sort', '-published_at')
        if sort_by in ['published_at', '-published_at', 'title', 'word_count', 'difficulty_score']:
            queryset = queryset.order_by(sort_by)
        
        return queryset


class ArticleDetailView(generics.RetrieveAPIView):
    """Get article details with full content."""
    serializer_class = ArticleDetailSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return Article.objects.filter(is_published=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Increment view count when article is accessed."""
        article = self.get_object()
        article.view_count += 1
        article.save(update_fields=['view_count'])
        
        # Create or update user progress
        progress, created = UserReadingProgress.objects.get_or_create(
            user=request.user,
            article=article,
            defaults={
                'started_at': timezone.now(),
                'last_read_at': timezone.now()
            }
        )
        
        if not created:
            progress.last_read_at = timezone.now()
            progress.save(update_fields=['last_read_at'])
        
        return super().retrieve(request, *args, **kwargs)


class UserReadingProgressListView(generics.ListAPIView):
    """List user's reading progress."""
    serializer_class = UserReadingProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserReadingProgress.objects.filter(user=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter == 'completed':
            queryset = queryset.filter(is_completed=True)
        elif status_filter == 'bookmarked':
            queryset = queryset.filter(is_bookmarked=True)
        elif status_filter == 'in_progress':
            queryset = queryset.filter(is_completed=False, percentage_read__gt=0)
        
        return queryset.order_by('-last_read_at')


class UpdateReadingProgressView(generics.GenericAPIView):
    """Update reading progress."""
    serializer_class = ReadingProgressUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        """Update user's reading progress for an article."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        article_id = serializer.validated_data['article_id']
        words_read = serializer.validated_data['words_read']
        current_position = serializer.validated_data['current_position']
        reading_time_seconds = serializer.validated_data['reading_time_seconds']
        
        try:
            article = Article.objects.get(id=article_id)
        except Article.DoesNotExist:
            return Response(
                {'error': 'Article not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get or create progress
        progress, created = UserReadingProgress.objects.get_or_create(
            user=request.user,
            article=article,
            defaults={
                'current_position': current_position,
                'started_at': timezone.now()
            }
        )
        
        # Update progress
        progress.update_progress(words_read, reading_time_seconds)
        progress.current_position = current_position
        progress.save(update_fields=['current_position'])
        
        # Update daily stats
        self.update_daily_stats(request.user, words_read, reading_time_seconds)
        
        return Response({
            'message': 'Progress updated successfully',
            'percentage_read': progress.percentage_read,
            'words_read': progress.words_read,
            'is_completed': progress.is_completed,
            'reading_speed_wpm': progress.reading_speed_wpm
        })
    
    def update_daily_stats(self, user, words_read, reading_time_seconds):
        """Update daily reading statistics."""
        today = timezone.now().date()
        
        stats, created = ReadingStats.objects.get_or_create(
            user=user,
            date=today,
            defaults={
                'articles_read': 0,
                'words_read': 0,
                'time_spent_minutes': 0
            }
        )
        
        stats.words_read += words_read
        stats.time_spent_minutes += reading_time_seconds // 60
        
        # Update reading streak
        if stats.articles_read == 0:
            stats.reading_streak = self.calculate_reading_streak(user)
        
        stats.articles_read += 1
        stats.save()


class ComprehensionQuestionListView(generics.ListAPIView):
    """List comprehension questions for an article."""
    serializer_class = ComprehensionQuestionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        article_id = self.kwargs['article_id']
        return ComprehensionQuestion.objects.filter(article_id=article_id).order_by('position')


class AnswerQuestionView(generics.GenericAPIView):
    """Answer comprehension questions."""
    serializer_class = QuestionAnswerSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        """Submit answer to a comprehension question."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        question_id = serializer.validated_data['question_id']
        user_answer = serializer.validated_data['answer']
        time_taken_seconds = serializer.validated_data.get('time_taken_seconds', 0)
        
        try:
            question = ComprehensionQuestion.objects.get(id=question_id)
        except ComprehensionQuestion.DoesNotExist:
            return Response(
                {'error': 'Question not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if already answered
        existing_answer = UserQuestionAnswer.objects.filter(
            user=request.user, question=question
        ).first()
        
        if existing_answer:
            existing_answer.attempt_number += 1
            existing_answer.user_answer = user_answer
            existing_answer.time_taken_seconds = time_taken_seconds
            existing_answer.save()
            user_answer_obj = existing_answer
        else:
            user_answer_obj = UserQuestionAnswer.objects.create(
                user=request.user,
                question=question,
                user_answer=user_answer,
                time_taken_seconds=time_taken_seconds
            )
        
        # Check if answer is correct
        is_correct = user_answer.lower().strip() == question.correct_answer.lower().strip()
        points_earned = question.points if is_correct else 0
        
        user_answer_obj.is_correct = is_correct
        user_answer_obj.points_earned = points_earned
        user_answer_obj.save()
        
        # Update user progress
        self.update_comprehension_stats(request.user, is_correct)
        
        return Response({
            'is_correct': is_correct,
            'points_earned': points_earned,
            'explanation': question.explanation,
            'attempt_number': user_answer_obj.attempt_number
        })
    
    def update_comprehension_stats(self, user, is_correct):
        """Update comprehension statistics."""
        today = timezone.now().date()
        
        stats, created = ReadingStats.objects.get_or_create(
            user=user,
            date=today
        )
        
        stats.questions_answered += 1
        if is_correct:
            stats.correct_answers += 1
        
        # Calculate accuracy rate
        if stats.questions_answered > 0:
            stats.accuracy_rate = (stats.correct_answers / stats.questions_answered) * 100
        
        stats.save()


class ReadingChallengeListView(generics.ListAPIView):
    """List available reading challenges."""
    serializer_class = ReadingChallengeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        now = timezone.now()
        return ReadingChallenge.objects.filter(
            is_active=True,
            start_date__lte=now,
            end_date__gte=now
        ).order_by('start_date')


class ReadingGoalsListView(generics.ListCreateAPIView):
    """List and create reading goals."""
    serializer_class = ReadingGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ReadingGoal.objects.filter(
            user=self.request.user, is_active=True
        ).order_by('target_date')


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def reading_stats(request):
    """Get user's reading statistics summary."""
    user = request.user
    
    # Basic stats
    total_articles = UserReadingProgress.objects.filter(
        user=user, is_completed=True
    ).count()
    
    total_words = UserReadingProgress.objects.filter(
        user=user
    ).aggregate(total=Sum('words_read'))['total'] or 0
    
    total_time = UserReadingProgress.objects.filter(
        user=user
    ).aggregate(total=Sum('total_reading_time'))['total'] or 0
    total_time_minutes = total_time // 60
    
    # Average reading speed
    avg_speed = UserReadingProgress.objects.filter(
        user=user, reading_speed_wpm__gt=0
    ).aggregate(avg=Avg('reading_speed_wpm'))['avg'] or 0
    
    # Streak
    current_streak = user.current_streak
    longest_streak = user.longest_streak
    
    # Accuracy
    total_questions = UserQuestionAnswer.objects.filter(user=user).count()
    correct_answers = UserQuestionAnswer.objects.filter(
        user=user, is_correct=True
    ).count()
    average_accuracy = (correct_answers / total_questions * 100) if total_questions > 0 else 0
    
    # Vocabulary
    vocabulary_learned = UserReadingProgress.objects.filter(
        user=user, is_completed=True
    ).count() * 5  # Estimate 5 new words per article
    
    # Challenges
    challenges_completed = UserReadingChallenge.objects.filter(
        user=user, is_completed=True
    ).count()
    
    # Improvement rate (simplified)
    improvement_rate = 0.0
    if total_articles > 10:
        recent_avg = UserReadingProgress.objects.filter(
            user=user, is_completed=True
        ).order_by('-last_read_at')[:5].aggregate(
            avg=Avg('reading_speed_wpm')
        )['avg'] or 0
        
        overall_avg = UserReadingProgress.objects.filter(
            user=user, is_completed=True
        ).aggregate(
            avg=Avg('reading_speed_wpm')
        )['avg'] or 0
        
        if overall_avg > 0:
            improvement_rate = ((recent_avg - overall_avg) / overall_avg) * 100
    
    data = {
        'total_articles': total_articles,
        'total_words': total_words,
        'total_time_minutes': total_time_minutes,
        'average_speed_wpm': round(avg_speed, 1),
        'current_streak': current_streak,
        'longest_streak': longest_streak,
        'average_accuracy': round(average_accuracy, 1),
        'vocabulary_learned': vocabulary_learned,
        'challenges_completed': challenges_completed,
        'improvement_rate': round(improvement_rate, 1)
    }
    
    serializer = ReadingStatsSummarySerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def bookmark_article(request, article_id):
    """Bookmark or unbookmark an article."""
    try:
        article = Article.objects.get(id=article_id)
    except Article.DoesNotExist:
        return Response(
            {'error': 'Article not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    progress, created = UserReadingProgress.objects.get_or_create(
        user=request.user,
        article=article
    )
    
    progress.is_bookmarked = not progress.is_bookmarked
    progress.save(update_fields=['is_bookmarked'])
    
    return Response({
        'is_bookmarked': progress.is_bookmarked,
        'message': 'Article bookmarked' if progress.is_bookmarked else 'Bookmark removed'
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def rate_article(request, article_id):
    """Rate an article."""
    try:
        article = Article.objects.get(id=article_id)
    except Article.DoesNotExist:
        return Response(
            {'error': 'Article not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    rating = request.data.get('rating')
    if not rating or not (1 <= rating <= 5):
        return Response(
            {'error': 'Rating must be between 1 and 5'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    progress, created = UserReadingProgress.objects.get_or_create(
        user=request.user,
        article=article
    )
    
    progress.user_rating = rating
    progress.save(update_fields=['user_rating'])
    
    # Update article average rating
    ratings = UserReadingProgress.objects.filter(
        article=article, user_rating__isnull=False
    ).aggregate(avg=Avg('user_rating'))['avg']
    
    article.average_rating = round(ratings, 1) if ratings else 0
    article.save(update_fields=['average_rating'])
    
    return Response({
        'message': 'Rating submitted successfully',
        'rating': rating,
        'average_rating': article.average_rating
    })


def calculate_reading_streak(user):
    """Calculate user's reading streak."""
    # Get recent reading dates
    recent_dates = ReadingStats.objects.filter(
        user=user,
        articles_read__gt=0
    ).order_by('-date')[:30].values_list('date', flat=True)
    
    if not recent_dates:
        return 0
    
    streak = 0
    today = timezone.now().date()
    
    for i, date in enumerate(recent_dates):
        expected_date = today - timezone.timedelta(days=i)
        if date == expected_date:
            streak += 1
        else:
            break
    
    return streak
