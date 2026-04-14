"""
Admin configuration for writing app.
"""
from django.contrib import admin
from .models import (
    WritingPrompt, WritingTemplate, WritingAttempt, GrammarCorrection,
    WritingReview, WritingProgress, WritingChallenge, UserChallengeProgress,
    WritingVocabulary, WritingFeedback, WritingStreak
)


@admin.register(WritingPrompt)
class WritingPromptAdmin(admin.ModelAdmin):
    """Writing prompt admin."""
    list_display = ['title', 'level', 'prompt_type', 'min_words', 'average_score', 'attempts_count', 'is_featured']
    list_filter = ['level', 'prompt_type', 'is_active', 'is_featured']
    search_fields = ['title', 'description', 'instructions']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'instructions')
        }),
        ('Requirements', {
            'fields': ('level', 'prompt_type', 'min_words', 'max_words', 'time_limit_minutes')
        }),
        ('Content', {
            'fields': ('example_text', 'useful_phrases', 'vocabulary_suggestions')
        }),
        ('Statistics', {
            'fields': ('usage_count', 'average_score', 'attempts_count')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured')
        }),
    )


@admin.register(WritingTemplate)
class WritingTemplateAdmin(admin.ModelAdmin):
    """Writing template admin."""
    list_display = ['title', 'template_type', 'level', 'usage_count', 'is_active']
    list_filter = ['template_type', 'level', 'is_active']
    search_fields = ['title', 'description']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'template_type', 'level')
        }),
        ('Structure', {
            'fields': ('structure', 'word_distribution')
        }),
        ('Guides', {
            'fields': ('introduction_guide', 'body_guide', 'conclusion_guide')
        }),
        ('Resources', {
            'fields': ('transition_phrases', 'linking_words', 'vocabulary_suggestions')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )


@admin.register(WritingAttempt)
class WritingAttemptAdmin(admin.ModelAdmin):
    """Writing attempt admin."""
    list_display = ['user', 'prompt', 'word_count', 'overall_score', 'status', 'submitted_at']
    list_filter = ['status', 'prompt__level', 'prompt__prompt_type']
    search_fields = ['user__email', 'prompt__title', 'title']
    raw_id_fields = ['user', 'prompt']
    date_hierarchy = 'started_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('user', 'prompt', 'title', 'content')
        }),
        ('Metadata', {
            'fields': ('word_count', 'time_taken_minutes')
        }),
        ('AI Analysis', {
            'fields': ('overall_score', 'task_response_score', 'coherence_score', 'vocabulary_score', 'grammar_score')
        }),
        ('Feedback', {
            'fields': ('strengths', 'weaknesses', 'suggestions', 'detailed_feedback')
        }),
        ('Status', {
            'fields': ('status', 'started_at', 'submitted_at', 'reviewed_at')
        }),
    )


@admin.register(GrammarCorrection)
class GrammarCorrectionAdmin(admin.ModelAdmin):
    """Grammar correction admin."""
    list_display = ['attempt', 'error_type', 'severity', 'original_text', 'corrected_text', 'is_learned']
    list_filter = ['error_type', 'severity', 'is_learned']
    search_fields = ['original_text', 'corrected_text', 'explanation']
    raw_id_fields = ['attempt']
    date_hierarchy = 'created_at'


@admin.register(WritingReview)
class WritingReviewAdmin(admin.ModelAdmin):
    """Writing review admin."""
    list_display = ['reviewer', 'attempt', 'rating', 'is_helpful', 'created_at']
    list_filter = ['rating', 'is_helpful', 'is_reported']
    search_fields = ['reviewer__email', 'attempt__prompt__title', 'feedback']
    raw_id_fields = ['reviewer', 'attempt']
    date_hierarchy = 'created_at'


@admin.register(WritingProgress)
class WritingProgressAdmin(admin.ModelAdmin):
    """Writing progress admin."""
    list_display = ['user', 'total_attempts', 'completed_attempts', 'average_score', 'current_streak_days', 'current_level']
    list_filter = ['current_level', 'current_streak_days']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'last_writing_date'
    
    fieldsets = (
        ('Statistics', {
            'fields': ('total_attempts', 'completed_attempts', 'total_words_written', 'average_word_count')
        }),
        ('Performance', {
            'fields': ('average_score', 'average_grammar_score', 'average_vocabulary_score')
        }),
        ('Progress', {
            'fields': ('current_streak_days', 'longest_streak_days', 'last_writing_date', 'current_level', 'level_progress')
        }),
        ('Skills', {
            'fields': ('grammar_skill', 'vocabulary_skill', 'coherence_skill', 'task_response_skill')
        }),
    )


@admin.register(WritingChallenge)
class WritingChallengeAdmin(admin.ModelAdmin):
    """Writing challenge admin."""
    list_display = ['title', 'challenge_type', 'target_attempts', 'target_words', 'coins_reward', 'is_active']
    list_filter = ['challenge_type', 'is_active']
    search_fields = ['title', 'description']
    date_hierarchy = 'start_date'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'challenge_type')
        }),
        ('Requirements', {
            'fields': ('target_attempts', 'target_words', 'target_score', 'target_days')
        }),
        ('Rewards', {
            'fields': ('coins_reward', 'badge_name')
        }),
        ('Status', {
            'fields': ('is_active', 'start_date', 'end_date')
        }),
    )


@admin.register(UserChallengeProgress)
class UserChallengeProgressAdmin(admin.ModelAdmin):
    """User challenge progress admin."""
    list_display = ['user', 'challenge', 'status', 'progress_percentage', 'completed_at']
    list_filter = ['status']
    search_fields = ['user__email', 'challenge__title']
    raw_id_fields = ['user', 'challenge']
    date_hierarchy = 'completed_at'


@admin.register(WritingVocabulary)
class WritingVocabularyAdmin(admin.ModelAdmin):
    """Writing vocabulary admin."""
    list_display = ['user', 'word', 'source_type', 'mastery_level', 'review_count', 'created_at']
    list_filter = ['source_type', 'mastery_level']
    search_fields = ['user__email', 'word', 'definition']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(WritingFeedback)
class WritingFeedbackAdmin(admin.ModelAdmin):
    """Writing feedback admin."""
    list_display = ['attempt', 'readability_score', 'complexity_score', 'fluency_score', 'generated_at']
    list_filter = ['generated_at']
    search_fields = ['attempt__prompt__title']
    raw_id_fields = ['attempt']
    date_hierarchy = 'generated_at'


@admin.register(WritingStreak)
class WritingStreakAdmin(admin.ModelAdmin):
    """Writing streak admin."""
    list_display = ['user', 'date', 'words_written', 'attempts_made', 'goal_met', 'bonus_earned']
    list_filter = ['goal_met', 'bonus_earned']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'
