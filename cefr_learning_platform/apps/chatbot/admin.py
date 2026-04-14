"""
Admin configuration for chatbot app.
"""
from django.contrib import admin
from .models import (
    Conversation, ChatMessage, GrammarCorrection, VocabularyLearned,
    ChatAchievement, UserChatStats, VoiceRecording, ConversationTopic,
    SituationRoleplay
)


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    """Conversation admin."""
    list_display = ['user', 'title', 'personality', 'mode', 'status', 'message_count', 'started_at']
    list_filter = ['personality', 'mode', 'status', 'started_at']
    search_fields = ['user__email', 'title', 'topic']
    raw_id_fields = ['user']
    date_hierarchy = 'started_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('user', 'title', 'personality', 'mode', 'status')
        }),
        ('Content', {
            'fields': ('topic', 'situation')
        }),
        ('Statistics', {
            'fields': ('message_count', 'duration_minutes', 'words_learned', 'corrections_received')
        }),
        ('Timestamps', {
            'fields': ('started_at', 'last_message_at', 'ended_at')
        }),
    )


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    """Chat message admin."""
    list_display = ['conversation', 'text', 'is_user', 'message_type', 'has_errors', 'created_at']
    list_filter = ['is_user', 'message_type', 'has_errors', 'created_at']
    search_fields = ['text', 'transcription', 'conversation__title']
    raw_id_fields = ['conversation']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Message Info', {
            'fields': ('conversation', 'text', 'is_user', 'message_type')
        }),
        ('Voice Data', {
            'fields': ('audio_file', 'transcription', 'duration_seconds')
        }),
        ('Correction Data', {
            'fields': ('original_text', 'corrections', 'has_errors')
        }),
        ('AI Analysis', {
            'fields': ('sentiment_score', 'complexity_score', 'grammar_score')
        }),
    )


@admin.register(GrammarCorrection)
class GrammarCorrectionAdmin(admin.ModelAdmin):
    """Grammar correction admin."""
    list_display = ['message', 'error_type', 'severity', 'original_text', 'corrected_text', 'is_learned', 'created_at']
    list_filter = ['error_type', 'severity', 'is_learned', 'created_at']
    search_fields = ['original_text', 'corrected_text', 'explanation']
    raw_id_fields = ['message']
    date_hierarchy = 'created_at'


@admin.register(VocabularyLearned)
class VocabularyLearnedAdmin(admin.ModelAdmin):
    """Vocabulary learned admin."""
    list_display = ['user', 'word', 'difficulty_level', 'mastery_score', 'review_count', 'created_at']
    list_filter = ['difficulty_level', 'created_at']
    search_fields = ['user__email', 'word', 'definition']
    raw_id_fields = ['user', 'conversation']
    date_hierarchy = 'created_at'


@admin.register(ChatAchievement)
class ChatAchievementAdmin(admin.ModelAdmin):
    """Chat achievement admin."""
    list_display = ['user', 'name', 'achievement_type', 'current_value', 'target_value', 'is_unlocked', 'unlocked_at']
    list_filter = ['achievement_type', 'is_unlocked', 'unlocked_at']
    search_fields = ['user__email', 'name', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'unlocked_at'


@admin.register(UserChatStats)
class UserChatStatsAdmin(admin.ModelAdmin):
    """User chat stats admin."""
    list_display = ['user', 'total_messages', 'total_conversations', 'current_streak_days', 'grammar_accuracy', 'last_chat_date']
    list_filter = ['current_streak_days', 'last_chat_date']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'last_chat_date'


@admin.register(VoiceRecording)
class VoiceRecordingAdmin(admin.ModelAdmin):
    """Voice recording admin."""
    list_display = ['user', 'message', 'duration_seconds', 'pronunciation_score', 'fluency_score', 'processing_status', 'created_at']
    list_filter = ['processing_status', 'created_at']
    search_fields = ['user__email', 'transcription']
    raw_id_fields = ['user', 'message']
    date_hierarchy = 'created_at'


@admin.register(ConversationTopic)
class ConversationTopicAdmin(admin.ModelAdmin):
    """Conversation topic admin."""
    list_display = ['name', 'category', 'min_level', 'max_level', 'usage_count', 'average_rating', 'is_active', 'is_featured']
    list_filter = ['category', 'min_level', 'max_level', 'is_active', 'is_featured']
    search_fields = ['name', 'description']
    date_hierarchy = 'updated_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'category', 'description')
        }),
        ('Level Settings', {
            'fields': ('min_level', 'max_level')
        }),
        ('Content', {
            'fields': ('starter_questions', 'vocabulary_suggestions', 'cultural_notes')
        }),
        ('Statistics', {
            'fields': ('usage_count', 'average_rating')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured')
        }),
    )


@admin.register(SituationRoleplay)
class SituationRoleplayAdmin(admin.ModelAdmin):
    """Situation roleplay admin."""
    list_display = ['name', 'scenario_type', 'difficulty', 'user_role', 'ai_role', 'usage_count', 'completion_rate', 'is_active']
    list_filter = ['scenario_type', 'difficulty', 'is_active']
    search_fields = ['name', 'description', 'context']
    date_hierarchy = 'updated_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'description', 'scenario_type', 'difficulty')
        }),
        ('Roles', {
            'fields': ('user_role', 'ai_role', 'context')
        }),
        ('Content', {
            'fields': ('objectives', 'starter_dialogue', 'key_phrases')
        }),
        ('Statistics', {
            'fields': ('usage_count', 'completion_rate')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
