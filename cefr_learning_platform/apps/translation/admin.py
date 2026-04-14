"""
Admin configuration for translation app.
"""
from django.contrib import admin
from .models import (
    Translation, Phrasebook, Phrase, TranslationHistory, LanguagePair,
    TranslationCache, GrammarNote, ContextExample, UserVocabulary, Idiom,
    ConversationPractice, VoiceRecording, TranslationRequest
)


@admin.register(Translation)
class TranslationAdmin(admin.ModelAdmin):
    """Translation admin."""
    list_display = ['user', 'source_text', 'target_text', 'source_language', 'target_language', 'is_saved', 'is_favorite', 'created_at']
    list_filter = ['source_language', 'target_language', 'is_saved', 'is_favorite', 'created_at']
    search_fields = ['user__email', 'source_text', 'target_text', 'category']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Translation Data', {
            'fields': ('user', 'source_text', 'source_language', 'target_text', 'target_language')
        }),
        ('Metadata', {
            'fields': ('is_saved', 'is_favorite', 'category', 'context')
        }),
        ('AI Enhancement', {
            'fields': ('confidence_score', 'alternative_translations')
        }),
    )


@admin.register(Phrasebook)
class PhrasebookAdmin(admin.ModelAdmin):
    """Phrasebook admin."""
    list_display = ['user', 'name', 'category', 'is_public', 'created_at']
    list_filter = ['category', 'is_public', 'created_at']
    search_fields = ['user__email', 'name', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(Phrase)
class PhraseAdmin(admin.ModelAdmin):
    """Phrase admin."""
    list_display = ['phrasebook', 'source_phrase', 'target_phrase', 'source_language', 'target_language', 'difficulty', 'practice_count']
    list_filter = ['source_language', 'target_language', 'difficulty', 'created_at']
    search_fields = ['source_phrase', 'target_phrase', 'pronunciation']
    raw_id_fields = ['phrasebook']
    date_hierarchy = 'created_at'


@admin.register(TranslationHistory)
class TranslationHistoryAdmin(admin.ModelAdmin):
    """Translation history admin."""
    list_display = ['user', 'source_text', 'source_language', 'target_language', 'confidence_score', 'created_at']
    list_filter = ['source_language', 'target_language', 'created_at']
    search_fields = ['user__email', 'source_text', 'translation_result']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(LanguagePair)
class LanguagePairAdmin(admin.ModelAdmin):
    """Language pair admin."""
    list_display = ['source_language', 'target_language', 'is_active', 'is_default', 'service_provider']
    list_filter = ['source_language', 'target_language', 'is_active', 'is_default', 'service_provider']
    search_fields = ['source_language', 'target_language']
    
    fieldsets = (
        ('Language Pair', {
            'fields': ('source_language', 'target_language', 'is_active', 'is_default')
        }),
        ('Service Configuration', {
            'fields': ('service_provider', 'api_key', 'daily_limit', 'monthly_limit')
        }),
    )


@admin.register(TranslationCache)
class TranslationCacheAdmin(admin.ModelAdmin):
    """Translation cache admin."""
    list_display = ['source_language', 'target_language', 'translation', 'usage_count', 'last_accessed']
    list_filter = ['source_language', 'target_language', 'last_accessed']
    search_fields = ['translation']
    date_hierarchy = 'last_accessed'


@admin.register(GrammarNote)
class GrammarNoteAdmin(admin.ModelAdmin):
    """Grammar note admin."""
    list_display = ['translation', 'title', 'grammar_rule', 'created_at']
    list_filter = ['grammar_rule', 'created_at']
    search_fields = ['title', 'explanation', 'grammar_rule']
    raw_id_fields = ['translation']
    date_hierarchy = 'created_at'


@admin.register(ContextExample)
class ContextExampleAdmin(admin.ModelAdmin):
    """Context example admin."""
    list_display = ['translation', 'context', 'created_at']
    list_filter = ['context', 'created_at']
    search_fields = ['context', 'example_sentence', 'explanation']
    raw_id_fields = ['translation']
    date_hierarchy = 'created_at'


@admin.register(UserVocabulary)
class UserVocabularyAdmin(admin.ModelAdmin):
    """User vocabulary admin."""
    list_display = ['user', 'word', 'difficulty', 'mastery_level', 'last_reviewed', 'created_at']
    list_filter = ['difficulty', 'mastery_level', 'created_at']
    search_fields = ['user__email', 'word', 'definition']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(Idiom)
class IdiomAdmin(admin.ModelAdmin):
    """Idiom admin."""
    list_display = ['idiom', 'meaning', 'category', 'difficulty', 'created_at']
    list_filter = ['category', 'difficulty', 'created_at']
    search_fields = ['idiom', 'meaning', 'literal_translation']
    date_hierarchy = 'created_at'


@admin.register(ConversationPractice)
class ConversationPracticeAdmin(admin.ModelAdmin):
    """Conversation practice admin."""
    list_display = ['user', 'title', 'scenario', 'difficulty', 'is_completed', 'completion_percentage']
    list_filter = ['scenario', 'difficulty', 'is_completed', 'created_at']
    search_fields = ['user__email', 'title', 'scenario']
    raw_id_fields = ['user', 'language_pair']
    date_hierarchy = 'created_at'


@admin.register(VoiceRecording)
class VoiceRecordingAdmin(admin.ModelAdmin):
    """Voice recording admin."""
    list_display = ['user', 'phrase', 'duration', 'pronunciation_score', 'created_at']
    list_filter = ['duration', 'created_at']
    search_fields = ['user__email', 'transcription']
    raw_id_fields = ['user', 'phrase']
    date_hierarchy = 'created_at'


@admin.register(TranslationRequest)
class TranslationRequestAdmin(admin.ModelAdmin):
    """Translation request admin."""
    list_display = ['user', 'status', 'source_language', 'target_language', 'created_at']
    list_filter = ['status', 'source_language', 'target_language', 'created_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Request Info', {
            'fields': ('user', 'status', 'source_language', 'target_language')
        }),
        ('Data', {
            'fields': ('texts', 'translations')
        }),
        ('Processing', {
            'fields': ('processing_started_at', 'completed_at', 'error_message')
        }),
    )
