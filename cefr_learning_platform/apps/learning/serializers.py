"""
Serializers for Learning module - Lessons, Progress, Categories.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Lesson, LessonCategory, UserLessonProgress, UserActivity, UserStats, DailyGoal, 
    UserAchievement, Leaderboard, Recommendation, StudySession, LearningPath, UserInsight,
    PlatformAnalytics, Report
)
from django.contrib.auth import get_user_model

User = get_user_model()


class LessonCategorySerializer(serializers.ModelSerializer):
    """Serializer for lesson categories."""
    
    class Meta:
        model = LessonCategory
        fields = [
            'id', 'name', 'slug', 'description', 'icon', 'color', 
            'is_active', 'sort_order'
        ]


class LessonSerializer(serializers.ModelSerializer):
    """Serializer for lessons (list view)."""
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    
    class Meta:
        model = Lesson
        fields = [
            'id', 'title', 'description', 'level', 'level_display',
            'category', 'category_name', 'category_slug', 'thumbnail',
            'duration_minutes', 'difficulty_score', 'tags',
            'coin_reward', 'xp_reward', 'is_premium', 'unlock_price_coins',
            'view_count', 'rating', 'rating_count', 'created_at'
        ]


class LessonDetailSerializer(serializers.ModelSerializer):
    """Serializer for lesson details."""
    category = LessonCategorySerializer(read_only=True)
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    
    class Meta:
        model = Lesson
        fields = [
            'id', 'title', 'description', 'content', 'level', 'level_display',
            'category', 'thumbnail', 'audio_url', 'video_url',
            'duration_minutes', 'difficulty_score', 'tags',
            'coin_reward', 'xp_reward', 'is_premium', 'unlock_price_coins',
            'view_count', 'rating', 'rating_count', 'created_at', 'updated_at'
        ]


class UserLessonProgressSerializer(serializers.ModelSerializer):
    """Serializer for user lesson progress."""
    lesson_title = serializers.CharField(source='lesson.title', read_only=True)
    lesson_level = serializers.CharField(source='lesson.level', read_only=True)
    lesson_category = serializers.CharField(source='lesson.category.name', read_only=True)
    
    class Meta:
        model = UserLessonProgress
        fields = [
            'id', 'lesson', 'lesson_title', 'lesson_level', 'lesson_category',
            'completion_percentage', 'is_completed', 'is_bookmarked',
            'started_at', 'completed_at', 'last_accessed_at',
            'total_time_spent_minutes', 'current_position', 'bookmarks', 'notes'
        ]
        read_only_fields = ['user']


class UserActivitySerializer(serializers.ModelSerializer):
    """Serializer for user activities."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    activity_type_display = serializers.CharField(source='get_activity_type_display', read_only=True)
    
    class Meta:
        model = UserActivity
        fields = [
            'id', 'user', 'user_email', 'activity_type', 'activity_type_display',
            'module', 'action', 'duration_minutes', 'points_earned',
            'coins_earned', 'metadata', 'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class UserStatsSerializer(serializers.ModelSerializer):
    """Serializer for user statistics."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    current_level_display = serializers.CharField(source='get_current_level_display', read_only=True)
    
    class Meta:
        model = UserStats
        fields = [
            'id', 'user', 'user_email', 'current_level', 'current_level_display',
            'level_progress', 'total_xp', 'current_streak', 'longest_streak',
            'vocabulary_score', 'speaking_score', 'reading_score',
            'writing_score', 'listening_score', 'grammar_score',
            'total_study_time', 'total_sessions', 'average_session_duration',
            'vocabulary_words_learned', 'books_read', 'podcasts_listened',
            'movies_watched', 'essays_written', 'tests_completed',
            'badges_earned', 'challenges_completed', 'friends_count',
            'last_active_date', 'current_week_minutes', 'current_month_minutes',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class DailyGoalSerializer(serializers.ModelSerializer):
    """Serializer for daily goals."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = DailyGoal
        fields = [
            'id', 'user', 'user_email', 'target_minutes', 'target_vocabulary',
            'target_sessions', 'minutes_completed', 'vocabulary_completed',
            'sessions_completed', 'is_completed', 'completion_percentage',
            'date', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'date', 'created_at', 'updated_at']


class UserAchievementSerializer(serializers.ModelSerializer):
    """Serializer for user achievements."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    progress_percentage = serializers.SerializerMethodField()
    
    class Meta:
        model = UserAchievement
        fields = [
            'id', 'user', 'user_email', 'badge_name', 'badge_icon',
            'description', 'category', 'points_value', 'coins_reward',
            'progress_value', 'target_value', 'progress_percentage',
            'is_unlocked', 'earned_at', 'created_at'
        ]
        read_only_fields = ['user', 'created_at']
    
    def get_progress_percentage(self, obj):
        """Get progress percentage."""
        if obj.target_value > 0:
            return (obj.progress_value / obj.target_value) * 100
        return 0


class LeaderboardSerializer(serializers.ModelSerializer):
    """Serializer for leaderboard entries."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_avatar = serializers.CharField(source='user.profile.avatar', read_only=True)
    leaderboard_type_display = serializers.CharField(source='get_leaderboard_type_display', read_only=True)
    
    class Meta:
        model = Leaderboard
        fields = [
            'id', 'user', 'user_email', 'user_avatar', 'leaderboard_type',
            'leaderboard_type_display', 'module', 'rank', 'score',
            'xp_points', 'coins_earned', 'period_start', 'period_end',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class RecommendationSerializer(serializers.ModelSerializer):
    """Serializer for recommendations."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    recommendation_type_display = serializers.CharField(source='get_recommendation_type_display', read_only=True)
    
    class Meta:
        model = Recommendation
        fields = [
            'id', 'user', 'user_email', 'recommendation_type',
            'recommendation_type_display', 'title', 'description',
            'module', 'content_id', 'content_url', 'priority',
            'estimated_duration', 'coins_reward', 'xp_reward',
            'is_viewed', 'is_completed', 'is_dismissed',
            'confidence_score', 'reasoning', 'created_at', 'expires_at'
        ]
        read_only_fields = ['user', 'created_at']


class StudySessionSerializer(serializers.ModelSerializer):
    """Serializer for study sessions."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    duration_display = serializers.SerializerMethodField()
    
    class Meta:
        model = StudySession
        fields = [
            'id', 'user', 'user_email', 'module', 'activity_type',
            'start_time', 'end_time', 'duration_minutes', 'duration_display',
            'activities_completed', 'points_earned', 'coins_earned',
            'focus_score', 'completion_rate', 'metadata', 'created_at'
        ]
        read_only_fields = ['user', 'start_time', 'created_at']
    
    def get_duration_display(self, obj):
        """Get formatted duration."""
        if obj.duration_minutes:
            hours = obj.duration_minutes // 60
            minutes = obj.duration_minutes % 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            else:
                return f"{minutes}m"
        return "N/A"


class LearningPathSerializer(serializers.ModelSerializer):
    """Serializer for learning paths."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = LearningPath
        fields = [
            'id', 'user', 'user_email', 'name', 'description',
            'target_level', 'current_level', 'total_steps',
            'completed_steps', 'progress_percentage', 'steps',
            'estimated_duration', 'is_active', 'is_completed',
            'created_at', 'updated_at', 'completed_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at', 'completed_at']


class UserInsightSerializer(serializers.ModelSerializer):
    """Serializer for user insights."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    insight_type_display = serializers.CharField(source='get_insight_type_display', read_only=True)
    
    class Meta:
        model = UserInsight
        fields = [
            'id', 'user', 'user_email', 'insight_type', 'insight_type_display',
            'title', 'description', 'confidence_score', 'supporting_data',
            'is_actionable', 'suggested_actions', 'is_read', 'is_dismissed',
            'created_at', 'expires_at'
        ]
        read_only_fields = ['user', 'created_at']


class PlatformAnalyticsSerializer(serializers.ModelSerializer):
    """Serializer for platform analytics."""
    metric_type_display = serializers.CharField(source='get_metric_type_display', read_only=True)
    
    class Meta:
        model = PlatformAnalytics
        fields = [
            'id', 'metric_type', 'metric_type_display', 'value', 'date',
            'module', 'user_level', 'user_country', 'metadata', 'created_at'
        ]
        read_only_fields = ['created_at']


class ReportSerializer(serializers.ModelSerializer):
    """Serializer for reports."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    report_type_display = serializers.CharField(source='get_report_type_display', read_only=True)
    
    class Meta:
        model = Report
        fields = [
            'id', 'user', 'user_email', 'report_type', 'report_type_display',
            'title', 'content', 'data', 'charts', 'file_path',
            'file_format', 'is_generated', 'is_downloaded',
            'period_start', 'period_end', 'created_at', 'generated_at'
        ]
        read_only_fields = ['user', 'created_at', 'generated_at']


class DashboardStatsSerializer(serializers.Serializer):
    """Serializer for dashboard statistics."""
    current_level = serializers.CharField()
    level_progress = serializers.FloatField()
    total_xp = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    coins_balance = serializers.IntegerField()
    today_minutes = serializers.IntegerField()
    today_goal = serializers.IntegerField()
    today_progress = serializers.FloatField()
    weekly_activity = serializers.JSONField()
    skills_radar = serializers.JSONField()
    recent_achievements = UserAchievementSerializer(many=True)
    leaderboard_position = serializers.IntegerField()
    upcoming_events = serializers.ListField()


class WeeklyActivitySerializer(serializers.Serializer):
    """Serializer for weekly activity data."""
    days = serializers.ListField(child=serializers.CharField())
    minutes = serializers.ListField(child=serializers.IntegerField())
    sessions = serializers.ListField(child=serializers.IntegerField())
    points = serializers.ListField(child=serializers.IntegerField())


class SkillsRadarSerializer(serializers.Serializer):
    """Serializer for skills radar chart data."""
    labels = serializers.ListField(child=serializers.CharField())
    values = serializers.ListField(child=serializers.FloatField())
    max_value = serializers.FloatField()


class ProgressChartSerializer(serializers.Serializer):
    """Serializer for progress charts."""
    dates = serializers.ListField(child=serializers.CharField())
    xp_progress = serializers.ListField(child=serializers.IntegerField())
    skill_scores = serializers.JSONField()
    study_time = serializers.ListField(child=serializers.IntegerField())


class RecommendationCardSerializer(serializers.Serializer):
    """Serializer for recommendation cards."""
    id = serializers.IntegerField()
    title = serializers.CharField()
    description = serializers.CharField()
    type = serializers.CharField()
    module = serializers.CharField()
    duration = serializers.IntegerField()
    coins = serializers.IntegerField()
    xp = serializers.IntegerField()
    priority = serializers.IntegerField()
    url = serializers.CharField()


class AchievementCardSerializer(serializers.Serializer):
    """Serializer for achievement cards."""
    badge_name = serializers.CharField()
    badge_icon = serializers.CharField()
    description = serializers.CharField()
    earned_at = serializers.DateTimeField()
    is_new = serializers.BooleanField()


class LeaderboardCardSerializer(serializers.Serializer):
    """Serializer for leaderboard cards."""
    rank = serializers.IntegerField()
    user_email = serializers.CharField()
    user_avatar = serializers.CharField()
    score = serializers.IntegerField()
    xp_points = serializers.IntegerField()
    is_current_user = serializers.BooleanField()


class UpcomingEventSerializer(serializers.Serializer):
    """Serializer for upcoming events."""
    id = serializers.IntegerField()
    title = serializers.CharField()
    type = serializers.CharField()
    start_time = serializers.DateTimeField()
    duration = serializers.IntegerField()
    participants = serializers.IntegerField()
    is_joined = serializers.BooleanField()


class StudyStreakSerializer(serializers.Serializer):
    """Serializer for study streak data."""
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    streak_dates = serializers.ListField(child=serializers.CharField())
    today_completed = serializers.BooleanField()
    next_milestone = serializers.IntegerField()


class GoalProgressSerializer(serializers.Serializer):
    """Serializer for goal progress."""
    daily_goal = serializers.IntegerField()
    daily_completed = serializers.IntegerField()
    daily_percentage = serializers.FloatField()
    weekly_goal = serializers.IntegerField()
    weekly_completed = serializers.IntegerField()
    weekly_percentage = serializers.FloatField()
    monthly_goal = serializers.IntegerField()
    monthly_completed = serializers.IntegerField()
    monthly_percentage = serializers.FloatField()


class LearningInsightSerializer(serializers.Serializer):
    """Serializer for learning insights."""
    title = serializers.CharField()
    description = serializers.CharField()
    type = serializers.CharField()
    confidence = serializers.FloatField()
    actionable = serializers.BooleanField()
    suggestions = serializers.ListField()


class PerformanceTrendSerializer(serializers.Serializer):
    """Serializer for performance trends."""
    period = serializers.CharField()
    xp_trend = serializers.FloatField()
    skill_trends = serializers.JSONField()
    activity_trend = serializers.FloatField()
    improvement_rate = serializers.FloatField()


class ComparisonDataSerializer(serializers.Serializer):
    """Serializer for comparison data."""
    user_rank = serializers.IntegerField()
    total_users = serializers.IntegerField()
    percentile = serializers.FloatField()
    above_average_skills = serializers.ListField()
    below_average_skills = serializers.ListField()


class MotivationalMessageSerializer(serializers.Serializer):
    """Serializer for motivational messages."""
    message = serializers.CharField()
    type = serializers.CharField()
    priority = serializers.IntegerField()
    expires_at = serializers.DateTimeField()


class QuickActionSerializer(serializers.Serializer):
    """Serializer for quick actions."""
    action = serializers.CharField()
    title = serializers.CharField()
    description = serializers.CharField()
    icon = serializers.CharField()
    url = serializers.CharField()
    estimated_time = serializers.IntegerField()


class NotificationSerializer(serializers.Serializer):
    """Serializer for dashboard notifications."""
    id = serializers.IntegerField()
    type = serializers.CharField()
    title = serializers.CharField()
    message = serializers.CharField()
    is_read = serializers.BooleanField()
    priority = serializers.CharField()
    created_at = serializers.DateTimeField()
    action_url = serializers.CharField()


class SearchSuggestionSerializer(serializers.Serializer):
    """Serializer for search suggestions."""
    type = serializers.CharField()
    title = serializers.CharField()
    description = serializers.CharField()
    url = serializers.CharField()
    icon = serializers.CharField()


class FilterOptionsSerializer(serializers.Serializer):
    """Serializer for filter options."""
    date_range = serializers.ListField(child=serializers.CharField())
    modules = serializers.ListField(child=serializers.CharField())
    activity_types = serializers.ListField(child=serializers.CharField())
    skill_levels = serializers.ListField(child=serializers.CharField())


class ExportOptionsSerializer(serializers.Serializer):
    """Serializer for export options."""
    format = serializers.ChoiceField(choices=['pdf', 'excel', 'csv'])
    date_range = serializers.ListField(child=serializers.CharField())
    include_charts = serializers.BooleanField(default=True)
    include_details = serializers.BooleanField(default=True)
    modules = serializers.ListField(child=serializers.CharField())


class WidgetConfigSerializer(serializers.Serializer):
    """Serializer for widget configuration."""
    widget_type = serializers.CharField()
    title = serializers.CharField()
    position = serializers.JSONField()
    size = serializers.JSONField()
    is_visible = serializers.BooleanField()
    config = serializers.JSONField()


class UserPreferenceSerializer(serializers.Serializer):
    """Serializer for user preferences."""
    dashboard_layout = serializers.JSONField()
    notification_settings = serializers.JSONField()
    privacy_settings = serializers.JSONField()
    learning_preferences = serializers.JSONField()
    display_settings = serializers.JSONField()
