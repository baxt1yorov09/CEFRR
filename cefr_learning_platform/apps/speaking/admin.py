"""
Admin configuration for speaking app.
"""
from django.contrib import admin
from .models import (
    SpeakingTopic, SpeakingSession, SpeakingMessage, PronunciationAssessment,
    SpeakingGoal, SpeakingProgress, SpeakingChallenge, UserChallengeParticipation
)


@admin.register(SpeakingTopic)
class SpeakingTopicAdmin(admin.ModelAdmin):
    """Speaking Topic admin."""
    list_display = ['title', 'level', 'topic_type', 'estimated_duration', 'is_active', 'is_featured']
    list_filter = ['level', 'topic_type', 'is_active', 'is_featured']
    search_fields = ['title', 'description']
    list_editable = ['is_active', 'is_featured']
    ordering = ['-is_featured', 'usage_count']


@admin.register(SpeakingSession)
class SpeakingSessionAdmin(admin.ModelAdmin):
    """Speaking Session admin."""
    list_display = ['user', 'title', 'topic', 'started_at', 'duration_seconds', 'overall_score', 'is_completed']
    list_filter = ['topic__level', 'topic__topic_type', 'is_completed', 'started_at']
    search_fields = ['user__email', 'title']
    raw_id_fields = ['user', 'topic']
    date_hierarchy = 'started_at'


@admin.register(SpeakingMessage)
class SpeakingMessageAdmin(admin.ModelAdmin):
    """Speaking Message admin."""
    list_display = ['session', 'message_type', 'text_preview', 'timestamp']
    list_filter = ['message_type', 'timestamp']
    search_fields = ['session__title', 'text']
    raw_id_fields = ['session']
    date_hierarchy = 'timestamp'
    
    def text_preview(self, obj):
        return obj.text[:50] + '...' if len(obj.text) > 50 else obj.text
    text_preview.short_description = 'Text Preview'


@admin.register(PronunciationAssessment)
class PronunciationAssessmentAdmin(admin.ModelAdmin):
    """Pronunciation Assessment admin."""
    list_display = ['user', 'session', 'overall_score', 'accuracy_score', 'fluency_score', 'created_at']
    list_filter = ['overall_score', 'accuracy_score', 'fluency_score', 'created_at']
    search_fields = ['user__email', 'session__title']
    raw_id_fields = ['user', 'session', 'message']
    date_hierarchy = 'created_at'


@admin.register(SpeakingGoal)
class SpeakingGoalAdmin(admin.ModelAdmin):
    """Speaking Goal admin."""
    list_display = ['user', 'goal_type', 'target_value', 'target_date', 'current_progress', 'is_completed']
    list_filter = ['goal_type', 'is_completed', 'target_date']
    search_fields = ['user__email', 'target_value']
    raw_id_fields = ['user']
    date_hierarchy = 'target_date'


@admin.register(SpeakingProgress)
class SpeakingProgressAdmin(admin.ModelAdmin):
    """Speaking Progress admin."""
    list_display = ['user', 'date', 'total_sessions', 'total_minutes', 'average_score', 'confidence_level']
    list_filter = ['date', 'confidence_level']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'


@admin.register(SpeakingChallenge)
class SpeakingChallengeAdmin(admin.ModelAdmin):
    """Speaking Challenge admin."""
    list_display = ['title', 'challenge_type', 'min_level', 'max_level', 'coin_reward', 'start_date', 'end_date', 'is_active']
    list_filter = ['challenge_type', 'min_level', 'max_level', 'is_active']
    search_fields = ['title', 'description']
    list_editable = ['is_active']
    date_hierarchy = 'start_date'


@admin.register(UserChallengeParticipation)
class UserChallengeParticipationAdmin(admin.ModelAdmin):
    """User Challenge Participation admin."""
    list_display = ['user', 'challenge', 'score', 'rank', 'is_completed', 'coins_earned', 'xp_earned']
    list_filter = ['is_completed', 'challenge__challenge_type']
    search_fields = ['user__email', 'challenge__title']
    raw_id_fields = ['user', 'challenge']
    ordering = ['-score']
