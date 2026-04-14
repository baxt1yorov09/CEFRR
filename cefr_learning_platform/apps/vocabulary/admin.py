"""
Admin configuration for vocabulary app.
"""
from django.contrib import admin
from .models import VocabularyWord, UserVocabulary, VocabularySet, WordOfTheDay


@admin.register(VocabularyWord)
class VocabularyWordAdmin(admin.ModelAdmin):
    """Vocabulary Word admin."""
    list_display = ['word', 'level', 'part_of_speech']
    list_filter = ['level', 'part_of_speech']
    search_fields = ['word', 'definition']
    # list_editable = ['is_active']  # is_active field doesn't exist
    ordering = ['word']


@admin.register(UserVocabulary)
class UserVocabularyAdmin(admin.ModelAdmin):
    """User Vocabulary admin."""
    list_display = ['user', 'word', 'mastery_level', 'repetitions', 'next_review', 'is_favorite']
    list_filter = ['mastery_level', 'repetitions', 'source', 'is_favorite']
    search_fields = ['user__email', 'word__word']
    raw_id_fields = ['user', 'word']
    date_hierarchy = 'next_review'


@admin.register(VocabularySet)
class VocabularySetAdmin(admin.ModelAdmin):
    """Vocabulary Set admin."""
    # list_display = ['name', 'set_type', 'target_level', 'word_count', 'is_published', 'is_premium']  # word_count not a field
    list_display = ['name', 'set_type', 'target_level', 'is_published', 'is_premium']
    list_filter = ['set_type', 'target_level', 'is_published', 'is_premium']
    search_fields = ['name', 'description']
    filter_horizontal = ['words']
    list_editable = ['is_published', 'is_premium']


@admin.register(WordOfTheDay)
class WordOfTheDayAdmin(admin.ModelAdmin):
    """Word of the Day admin."""
    list_display = ['date', 'word']
    list_filter = ['date']
    search_fields = ['word__word']
    date_hierarchy = 'date'
