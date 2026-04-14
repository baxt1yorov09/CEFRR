"""
Views for Learning module - Lessons, Progress, Recommendations.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum
from django.shortcuts import get_object_or_404
from datetime import date, timedelta
import json

from .models import (
    Lesson, UserLessonProgress, LessonCategory, UserActivity,
    Recommendation, StudySession, LearningPath
)
from .serializers import (
    LessonSerializer, LessonDetailSerializer, UserLessonProgressSerializer,
    LessonCategorySerializer, RecommendationSerializer, StudySessionSerializer,
    LearningPathSerializer
)
from django.contrib.auth import get_user_model

User = get_user_model()


class LessonListView(generics.ListAPIView):
    """
    GET /api/v1/lessons/
    
    Query params:
    - level: A1, A2, B1, B2, C1, C2
    - category: grammar, vocabulary, etc.
    - search: keyword search
    - page: pagination
    """
    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Lesson.objects.filter(is_published=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by category
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category__slug=category)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(content__icontains=search)
            )
        
        # Order by popularity
        queryset = queryset.order_by('-view_count', '-created_at')
        
        return queryset


class LessonDetailView(generics.RetrieveAPIView):
    """
    GET /api/v1/lessons/{id}/
    """
    serializer_class = LessonDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Lesson.objects.all()
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Increment view count
        instance.view_count += 1
        instance.save(update_fields=['view_count'])
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)


class StartLessonView(generics.CreateAPIView):
    """
    POST /api/v1/lessons/{id}/start/
    
    Start tracking lesson progress
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def create(self, request, pk):
        lesson = get_object_or_404(Lesson, pk=pk)
        user = request.user
        
        # Check if premium required
        if lesson.is_premium and not user.is_premium_active:
            # Check coins
            if user.coins < lesson.unlock_price_coins:
                return Response(
                    {'error': 'Insufficient coins', 'required': lesson.unlock_price_coins, 'available': user.coins},
                    status=status.HTTP_402_PAYMENT_REQUIRED
                )
            
            # Deduct coins
            if not user.spend_coins(lesson.unlock_price_coins, f'Unlocked lesson: {lesson.title}'):
                return Response(
                    {'error': 'Failed to process payment'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # Create or get progress
        progress, created = UserLessonProgress.objects.get_or_create(
            user=user,
            lesson=lesson,
            defaults={
                'started_at': timezone.now(),
                'last_accessed_at': timezone.now()
            }
        )
        
        if not created:
            progress.last_accessed_at = timezone.now()
            progress.save(update_fields=['last_accessed_at'])
        
        # Record activity
        UserActivity.objects.create(
            user=user,
            activity_type='lesson_start',
            content_type='lesson',
            content_id=lesson.id,
            content_title=lesson.title,
            coins_earned=0,
            xp_earned=0
        )
        
        return Response({
            'progress_id': progress.id,
            'lesson': LessonSerializer(lesson).data,
            'progress': UserLessonProgressSerializer(progress).data
        })


class CompleteLessonView(generics.UpdateAPIView):
    """
    POST /api/v1/lessons/{id}/complete/
    
    Mark lesson as completed and award rewards
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def update(self, request, pk):
        lesson = get_object_or_404(Lesson, pk=pk)
        user = request.user
        
        # Get or create progress
        progress, created = UserLessonProgress.objects.get_or_create(
            user=user,
            lesson=lesson
        )
        
        if progress.is_completed:
            return Response(
                {'error': 'Lesson already completed'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Mark as completed
        progress.is_completed = True
        progress.completed_at = timezone.now()
        progress.completion_percentage = 100
        progress.save()
        
        # Calculate rewards
        coins_earned = lesson.coin_reward
        xp_earned = lesson.xp_reward
        
        # Add rewards to user
        user.add_coins(coins_earned, f'Completed lesson: {lesson.title}')
        user.add_xp(xp_earned, f'Completed lesson: {lesson.title}')
        
        # Update streak
        user.update_streak()
        
        # Record activity
        UserActivity.objects.create(
            user=user,
            activity_type='lesson_complete',
            content_type='lesson',
            content_id=lesson.id,
            content_title=lesson.title,
            coins_earned=coins_earned,
            xp_earned=xp_earned
        )
        
        return Response({
            'message': 'Lesson completed successfully!',
            'rewards': {
                'coins': coins_earned,
                'xp': xp_earned
            },
            'progress': UserLessonProgressSerializer(progress).data
        })


class MyLessonsView(generics.ListAPIView):
    """
    GET /api/v1/lessons/my-progress/
    
    Get user's lesson progress and recommendations
    """
    serializer_class = UserLessonProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserLessonProgress.objects.filter(
            user=self.request.user
        ).order_by('-last_accessed_at')


class RecommendedLessonsView(generics.ListAPIView):
    """
    GET /api/v1/lessons/recommended/
    
    Get personalized lesson recommendations
    """
    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        
        # Get user's current level and weak areas
        weak_skills = []
        skill_scores = [
            ('grammar', user.grammar_score),
            ('vocabulary', user.vocabulary_score),
            ('reading', user.reading_score),
            ('writing', user.writing_score),
            ('listening', user.listening_score),
            ('speaking', user.speaking_score),
        ]
        
        # Find weakest skills
        skill_scores.sort(key=lambda x: x[1])
        weak_skills = [skill for skill, score in skill_scores[:2] if score < 70]
        
        # Get completed lessons
        completed_lessons = UserLessonProgress.objects.filter(
            user=user,
            is_completed=True
        ).values_list('lesson_id', flat=True)
        
        # Recommend lessons based on weak areas
        queryset = Lesson.objects.filter(
            is_published=True,
            level=user.current_level
        ).exclude(id__in=completed_lessons)
        
        if weak_skills:
            # Prioritize lessons for weak skills
            queryset = queryset.filter(
                Q(category__name__in=weak_skills) |
                Q(tags__overlap=weak_skills)
            )
        
        return queryset.order_by('-rating', '-view_count')[:10]


class LessonCategoriesView(generics.ListAPIView):
    """
    GET /api/v1/lessons/categories/
    
    Get available lesson categories
    """
    serializer_class = LessonCategorySerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = LessonCategory.objects.filter(is_active=True)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_lesson_progress(request):
    """
    POST /api/v1/lessons/{id}/progress/
    
    Update lesson progress (bookmark, notes, etc.)
    """
    lesson_id = request.data.get('lesson_id')
    progress_data = request.data.get('progress', {})
    
    try:
        progress = UserLessonProgress.objects.get(
            user=request.user,
            lesson_id=lesson_id
        )
        
        # Update progress fields
        if 'completion_percentage' in progress_data:
            progress.completion_percentage = progress_data['completion_percentage']
        
        if 'current_position' in progress_data:
            progress.current_position = progress_data['current_position']
        
        if 'notes' in progress_data:
            progress.notes = progress_data['notes']
        
        if 'bookmarks' in progress_data:
            progress.bookmarks = progress_data['bookmarks']
        
        progress.last_accessed_at = timezone.now()
        progress.save()
        
        return Response({
            'message': 'Progress updated successfully',
            'progress': UserLessonProgressSerializer(progress).data
        })
        
    except UserLessonProgress.DoesNotExist:
        return Response(
            {'error': 'Lesson progress not found'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def learning_stats(request):
    """
    GET /api/v1/lessons/stats/
    
    Get user's learning statistics
    """
    user = request.user
    
    # Basic stats
    total_lessons = Lesson.objects.filter(is_published=True).count()
    completed_lessons = UserLessonProgress.objects.filter(
        user=user,
        is_completed=True
    ).count()
    
    # Progress by level
    progress_by_level = {}
    for level_code, level_name in User.CEFR_LEVELS:
        level_lessons = Lesson.objects.filter(level=level_code, is_published=True)
        completed_in_level = UserLessonProgress.objects.filter(
            user=user,
            lesson__in=level_lessons,
            is_completed=True
        ).count()
        
        progress_by_level[level_code] = {
            'name': level_name,
            'total': level_lessons.count(),
            'completed': completed_in_level,
            'percentage': (completed_in_level / level_lessons.count() * 100) if level_lessons.count() > 0 else 0
        }
    
    # Recent activity
    recent_activity = UserActivity.objects.filter(
        user=user,
        activity_type__in=['lesson_start', 'lesson_complete']
    ).order_by('-created_at')[:10]
    
    # Study streak
    current_streak = user.current_streak
    longest_streak = user.longest_streak
    
    return Response({
        'overview': {
            'total_lessons': total_lessons,
            'completed_lessons': completed_lessons,
            'completion_percentage': (completed_lessons / total_lessons * 100) if total_lessons > 0 else 0,
            'current_level': user.current_level,
            'total_xp': user.xp_points,
            'total_coins': user.coins
        },
        'progress_by_level': progress_by_level,
        'streak': {
            'current': current_streak,
            'longest': longest_streak
        },
        'recent_activity': recent_activity.values('activity_type', 'content_title', 'created_at', 'coins_earned', 'xp_earned')
    })


def performance_trends(request):
    """Get performance trends analysis."""
    user = request.user
    
    # Get last 12 weeks of data
    twelve_weeks_ago = timezone.now() - timedelta(weeks=12)
    
    activities = UserActivity.objects.filter(
        user=user,
        created_at__gte=twelve_weeks_ago
    )
    
    # Calculate trends
    weekly_xp = []
    for i in range(12):
        week_start = timezone.now() - timedelta(weeks=i+1)
        week_end = timezone.now() - timedelta(weeks=i)
        
        week_xp = activities.filter(
            created_at__gte=week_start,
            created_at__lt=week_end
        ).aggregate(total=Sum('points_earned'))['total'] or 0
        
        weekly_xp.append(week_xp)
    
    # Calculate XP trend (simple linear regression)
    if len(weekly_xp) >= 2:
        xp_trend = (weekly_xp[-1] - weekly_xp[0]) / len(weekly_xp)
    else:
        xp_trend = 0
    
    # Get skill trends (mock data)
    skill_trends = {
        'grammar': 2.5,  # points per week
        'vocabulary': 3.2,
        'reading': 1.8,
        'writing': 2.1,
        'listening': 2.8,
        'speaking': 1.5
    }
    
    # Calculate activity trend
    recent_activity = activities.filter(
        created_at__gte=timezone.now() - timedelta(weeks=2)
    ).count()
    
    older_activity = activities.filter(
        created_at__gte=timezone.now() - timedelta(weeks=4),
        created_at__lt=timezone.now() - timedelta(weeks=2)
    ).count()
    
    activity_trend = ((recent_activity - older_activity) / older_activity * 100) if older_activity > 0 else 0
    
    # Calculate improvement rate
    improvement_rate = sum(skill_trends.values()) / len(skill_trends)
    
    data = {
        'period': '12 weeks',
        'xp_trend': xp_trend,
        'skill_trends': skill_trends,
        'activity_trend': activity_trend,
        'improvement_rate': improvement_rate
    }
    
    serializer = PerformanceTrendSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def comparison_data(request):
    """Get comparison data with other users."""
    user = request.user
    
    # Get user's stats
    stats, created = UserStats.objects.get_or_create(user=user)
    
    # Get all users at same level
    same_level_users = UserStats.objects.filter(
        current_level=stats.current_level
    ).exclude(user=user)
    
    total_users = same_level_users.count() + 1
    
    # Calculate percentile for each skill
    user_skills = {
        'grammar': stats.grammar_score,
        'vocabulary': stats.vocabulary_score,
        'reading': stats.reading_score,
        'writing': stats.writing_score,
        'listening': stats.listening_score,
        'speaking': stats.speaking_score
    }
    
    above_average_skills = []
    below_average_skills = []
    
    for skill, user_score in user_skills.items():
        avg_score = same_level_users.aggregate(
            avg=Avg(f'{skill}_score')
        )['avg'] or 0
        
        if user_score > avg_score:
            above_average_skills.append(skill.title())
        else:
            below_average_skills.append(skill.title())
    
    # Get user's rank
    user_rank = get_leaderboard_position(user) or total_users
    
    # Calculate percentile
    percentile = ((total_users - user_rank) / total_users) * 100
    
    data = {
        'user_rank': user_rank,
        'total_users': total_users,
        'percentile': percentile,
        'above_average_skills': above_average_skills,
        'below_average_skills': below_average_skills
    }
    
    serializer = ComparisonDataSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def motivational_messages(request):
    """Get motivational messages."""
    user = request.user
    
    stats, created = UserStats.objects.get_or_create(user=user)
    
    messages = []
    
    # Streak-based messages
    if stats.current_streak == 1:
        messages.append({
            'message': f"Great start! You've begun a new study streak. Keep it going! 🔥",
            'type': 'streak',
            'priority': 2,
            'expires_at': timezone.now() + timedelta(hours=24)
        })
    elif stats.current_streak >= 7:
        messages.append({
            'message': f"Incredible! {stats.current_streak} days of consistent learning! You're on fire! 🚀",
            'type': 'streak',
            'priority': 1,
            'expires_at': timezone.now() + timedelta(hours=24)
        })
    
    # Achievement-based messages
    recent_achievements = UserAchievement.objects.filter(
        user=user,
        is_unlocked=True,
        earned_at__gte=timezone.now() - timedelta(days=7)
    )
    
    if recent_achievements.exists():
        messages.append({
            'message': f"Congratulations on earning {recent_achievements.count()} new badge(s) this week! 🏆",
            'type': 'achievement',
            'priority': 2,
            'expires_at': timezone.now() + timedelta(hours=24)
        })
    
    # Progress-based messages
    if stats.level_progress >= 80:
        messages.append({
            'message': f"You're {stats.level_progress:.0f}% through {stats.current_level}! Almost to the next level! ⭐",
            'type': 'progress',
            'priority': 2,
            'expires_at': timezone.now() + timedelta(hours=12)
        })
    
    serializer = MotivationalMessageSerializer(messages, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def quick_actions(request):
    """Get quick action suggestions."""
    user = request.user
    
    # Get user's current level and stats
    stats, created = UserStats.objects.get_or_create(user=user)
    
    actions = []
    
    # Based on user's level and progress
    if stats.vocabulary_score < 70:
        actions.append({
            'action': 'vocabulary_practice',
            'title': 'Practice Vocabulary',
            'description': 'Improve your vocabulary with flashcards',
            'icon': '📚',
            'url': '/vocabulary/practice',
            'estimated_time': 15
        })
    
    if stats.speaking_score < 70:
        actions.append({
            'action': 'speaking_exercise',
            'title': 'Speaking Practice',
            'description': 'Practice speaking with AI tutor',
            'icon': '🎤',
            'url': '/speaking/practice',
            'estimated_time': 20
        })
    
    if stats.current_streak == 0:
        actions.append({
            'action': 'start_streak',
            'title': 'Start Your Streak',
            'description': 'Complete any activity to begin your streak',
            'icon': '🔥',
            'url': '/dashboard',
            'estimated_time': 10
        })
    
    # Always include daily goal action
    today = date.today()
    daily_goal, created = DailyGoal.objects.get_or_create(user=user, date=today)
    
    if not daily_goal.is_completed:
        actions.append({
            'action': 'complete_daily_goal',
            'title': 'Complete Daily Goal',
            'description': f'{daily_goal.minutes_completed}/{daily_goal.target_minutes} minutes completed',
            'icon': '🎯',
            'url': '/dashboard',
            'estimated_time': daily_goal.target_minutes - daily_goal.minutes_completed
        })
    
    serializer = QuickActionSerializer(actions, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def notifications(request):
    """Get user notifications."""
    user = request.user
    
    # Get unread insights as notifications
    insights = UserInsight.objects.filter(
        user=user,
        is_read=False
    ).order_by('-created_at')[:5]
    
    notifications = []
    for insight in insights:
        notification = {
            'id': insight.id,
            'type': insight.insight_type,
            'title': insight.title,
            'message': insight.description,
            'is_read': insight.is_read,
            'priority': 'high' if insight.confidence_score > 0.8 else 'medium',
            'created_at': insight.created_at,
            'action_url': f'/insights/{insight.id}'
        }
        notifications.append(notification)
    
    # Add achievement notifications
    recent_achievements = UserAchievement.objects.filter(
        user=user,
        is_unlocked=True,
        earned_at__gte=timezone.now() - timedelta(days=1)
    )
    
    for achievement in recent_achievements:
        notification = {
            'id': f"achievement_{achievement.id}",
            'type': 'achievement',
            'title': 'New Achievement!',
            'message': f'You earned the "{achievement.badge_name}" badge!',
            'is_read': False,
            'priority': 'high',
            'created_at': achievement.earned_at,
            'action_url': '/achievements'
        }
        notifications.append(notification)
    
    # Sort by priority and date
    notifications.sort(key=lambda x: (x['priority'], x['created_at']), reverse=True)
    
    serializer = NotificationSerializer(notifications[:10], many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def search_suggestions(request):
    """Get search suggestions."""
    query = request.GET.get('q', '').lower()
    
    if not query:
        return Response([])
    
    user = request.user
    suggestions = []
    
    # Search lessons
    # Mock data - would come from actual modules
    if 'vocab' in query:
        suggestions.append({
            'type': 'lesson',
            'title': 'Vocabulary Practice',
            'description': 'Improve your vocabulary',
            'url': '/vocabulary/practice',
            'icon': '📚'
        })
    
    if 'speak' in query:
        suggestions.append({
            'type': 'lesson',
            'title': 'Speaking Practice',
            'description': 'Practice speaking with AI',
            'url': '/speaking/practice',
            'icon': '🎤'
        })
    
    if 'test' in query:
        suggestions.append({
            'type': 'test',
            'title': 'Level Assessment',
            'description': 'Test your current level',
            'url': '/tests/assessment',
            'icon': '📝'
        })
    
    serializer = SearchSuggestionSerializer(suggestions, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def filter_options(request):
    """Get filter options for dashboard."""
    # Date range options
    date_ranges = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'Last year']
    
    # Module options
    modules = ['Vocabulary', 'Speaking', 'Reading', 'Writing', 'Listening', 'Tests']
    
    # Activity type options
    activity_types = ['Practice', 'Test', 'Review', 'Challenge']
    
    # Skill level options
    skill_levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    
    data = {
        'date_range': date_ranges,
        'modules': modules,
        'activity_types': activity_types,
        'skill_levels': skill_levels
    }
    
    serializer = FilterOptionsSerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def export_data(request):
    """Export user data."""
    serializer = ExportOptionsSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    user = request.user
    format_type = serializer.validated_data['format']
    date_range = serializer.validated_data.get('date_range', ['last_30_days'])
    include_charts = serializer.validated_data.get('include_charts', True)
    
    # Generate report (mock implementation)
    report = Report.objects.create(
        user=user,
        report_type='progress',
        title=f'Progress Report - {date_range[0]}',
        content='Generated progress report content...',
        file_format=format_type,
        period_start=timezone.now() - timedelta(days=30),
        period_end=timezone.now()
    )
    
    # Mark as generated
    report.is_generated = True
    report.generated_at = timezone.now()
    report.save()
    
    return Response({
        'message': 'Report generated successfully',
        'report_id': report.id,
        'download_url': f'/analytics/reports/{report.id}/download/'
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_widget_config(request):
    """Update dashboard widget configuration."""
    user = request.user
    
    # Get widget config from request
    widget_config = request.data.get('widgets', [])
    
    # Save to user preferences (mock implementation)
    # In real implementation, would save to UserPreference model
    
    return Response({
        'message': 'Widget configuration updated successfully'
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_preferences(request):
    """Get user preferences."""
    user = request.user
    
    # Mock preferences data
    preferences = {
        'dashboard_layout': {
            'widgets': [
                {'type': 'stats', 'position': {'x': 0, 'y': 0}, 'size': {'w': 4, 'h': 2}},
                {'type': 'progress', 'position': {'x': 4, 'y': 0}, 'size': {'w': 8, 'h': 2}},
                {'type': 'recommendations', 'position': {'x': 0, 'y': 2}, 'size': {'w': 6, 'h': 3}},
                {'type': 'leaderboard', 'position': {'x': 6, 'y': 2}, 'size': {'w': 6, 'h': 3}}
            ]
        },
        'notification_settings': {
            'email_notifications': True,
            'push_notifications': True,
            'achievement_alerts': True,
            'reminder_notifications': True
        },
        'privacy_settings': {
            'profile_visibility': 'friends',
            'activity_visibility': 'friends',
            'leaderboard_participation': True
        },
        'learning_preferences': {
            'daily_goal_minutes': 30,
            'preferred_study_time': 'evening',
            'difficulty_preference': 'adaptive'
        },
        'display_settings': {
            'theme': 'light',
            'language': 'en',
            'timezone': 'UTC'
        }
    }
    
    serializer = UserPreferenceSerializer(preferences)
    return Response(serializer.data)
