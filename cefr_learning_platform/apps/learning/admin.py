"""
Admin configuration for analytics app.
"""
from django.contrib import admin
from .models import (
    UserActivity, UserStats, DailyGoal, UserAchievement, Leaderboard,
    Recommendation, StudySession, LearningPath, UserInsight,
    PlatformAnalytics, Report
)


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    """User activity admin."""
    list_display = ['user', 'activity_type', 'module', 'action', 'duration_minutes', 'points_earned', 'created_at']
    list_filter = ['activity_type', 'module', 'created_at']
    search_fields = ['user__email', 'action', 'module']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserStats)
class UserStatsAdmin(admin.ModelAdmin):
    """User stats admin."""
    list_display = ['user', 'current_level', 'level_progress', 'total_xp', 'current_streak', 'last_active_date']
    list_filter = ['current_level', 'current_streak']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'last_active_date'
    
    fieldsets = (
        ('Progress', {
            'fields': ('current_level', 'level_progress', 'total_xp', 'current_streak', 'longest_streak')
        }),
        ('Skills', {
            'fields': ('vocabulary_score', 'speaking_score', 'reading_score', 'writing_score', 'listening_score', 'grammar_score')
        }),
        ('Activity', {
            'fields': ('total_study_time', 'total_sessions', 'average_session_duration')
        }),
        ('Content', {
            'fields': ('vocabulary_words_learned', 'books_read', 'podcasts_listened', 'movies_watched', 'essays_written', 'tests_completed')
        }),
        ('Achievements', {
            'fields': ('badges_earned', 'challenges_completed', 'friends_count')
        }),
        ('Time Tracking', {
            'fields': ('last_active_date', 'current_week_minutes', 'current_month_minutes')
        }),
    )


@admin.register(DailyGoal)
class DailyGoalAdmin(admin.ModelAdmin):
    """Daily goal admin."""
    list_display = ['user', 'date', 'target_minutes', 'minutes_completed', 'is_completed', 'completion_percentage']
    list_filter = ['is_completed', 'date']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'


@admin.register(UserAchievement)
class UserAchievementAdmin(admin.ModelAdmin):
    """User achievement admin."""
    list_display = ['user', 'badge_name', 'category', 'progress_value', 'target_value', 'is_unlocked', 'earned_at']
    list_filter = ['category', 'is_unlocked']
    search_fields = ['user__email', 'badge_name', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'earned_at'


@admin.register(Leaderboard)
class LeaderboardAdmin(admin.ModelAdmin):
    """Leaderboard admin."""
    list_display = ['user', 'leaderboard_type', 'rank', 'score', 'xp_points', 'period_start', 'period_end']
    list_filter = ['leaderboard_type', 'period_start']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'period_start'


@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    """Recommendation admin."""
    list_display = ['user', 'recommendation_type', 'title', 'priority', 'is_viewed', 'is_completed', 'created_at']
    list_filter = ['recommendation_type', 'is_viewed', 'is_completed']
    search_fields = ['user__email', 'title', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(StudySession)
class StudySessionAdmin(admin.ModelAdmin):
    """Study session admin."""
    list_display = ['user', 'module', 'activity_type', 'duration_minutes', 'points_earned', 'start_time']
    list_filter = ['module', 'activity_type', 'start_time']
    search_fields = ['user__email', 'module']
    raw_id_fields = ['user']
    date_hierarchy = 'start_time'


@admin.register(LearningPath)
class LearningPathAdmin(admin.ModelAdmin):
    """Learning path admin."""
    list_display = ['user', 'name', 'target_level', 'current_level', 'progress_percentage', 'is_active', 'is_completed']
    list_filter = ['target_level', 'is_active', 'is_completed']
    search_fields = ['user__email', 'name', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserInsight)
class UserInsightAdmin(admin.ModelAdmin):
    """User insight admin."""
    list_display = ['user', 'insight_type', 'title', 'confidence_score', 'is_read', 'is_dismissed', 'created_at']
    list_filter = ['insight_type', 'is_read', 'is_dismissed']
    search_fields = ['user__email', 'title', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(PlatformAnalytics)
class PlatformAnalyticsAdmin(admin.ModelAdmin):
    """Platform analytics admin."""
    list_display = ['metric_type', 'value', 'date', 'module', 'user_level']
    list_filter = ['metric_type', 'date', 'module', 'user_level']
    search_fields = ['module', 'user_country']
    date_hierarchy = 'date'
    
    fieldsets = (
        ('Metric', {
            'fields': ('metric_type', 'value')
        }),
        ('Dimensions', {
            'fields': ('date', 'module', 'user_level', 'user_country')
        }),
        ('Data', {
            'fields': ('metadata',)
        }),
    )


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    """Report admin."""
    list_display = ['user', 'report_type', 'title', 'is_generated', 'is_downloaded', 'period_start', 'period_end']
    list_filter = ['report_type', 'is_generated', 'is_downloaded']
    search_fields = ['user__email', 'title']
    raw_id_fields = ['user']
    date_hierarchy = 'period_start'
