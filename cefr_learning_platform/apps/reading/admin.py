"""
Admin configuration for reading app.
"""
from django.contrib import admin
from .models import (
    Article, UserReadingProgress, VocabularyHighlight, ComprehensionQuestion,
    UserQuestionAnswer, ReadingChallenge, UserReadingChallenge, ReadingGoal, ReadingStats
)


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    """Article admin."""
    list_display = ['title', 'level', 'article_type', 'word_count', 'is_published', 'is_featured', 'view_count']
    list_filter = ['level', 'article_type', 'is_published', 'is_featured', 'created_at']
    search_fields = ['title', 'content', 'author']
    list_editable = ['is_published', 'is_featured']
    prepopulated_fields = {}
    date_hierarchy = 'created_at'
    
    def save_model(self, request, obj, form, change):
        if not change:  # Only on creation
            obj.calculate_reading_metrics()
        super().save_model(request, obj, form, change)


@admin.register(UserReadingProgress)
class UserReadingProgressAdmin(admin.ModelAdmin):
    """User Reading Progress admin."""
    list_display = ['user', 'article', 'percentage_read', 'is_completed', 'is_bookmarked', 'last_read_at']
    list_filter = ['is_completed', 'is_bookmarked', 'last_read_at']
    search_fields = ['user__email', 'article__title']
    raw_id_fields = ['user', 'article']
    date_hierarchy = 'last_read_at'


@admin.register(VocabularyHighlight)
class VocabularyHighlightAdmin(admin.ModelAdmin):
    """Vocabulary Highlight admin."""
    list_display = ['article', 'word', 'difficulty_level', 'start_position', 'click_count']
    list_filter = ['difficulty_level', 'article__level']
    search_fields = ['word', 'article__title']
    raw_id_fields = ['article']


@admin.register(ComprehensionQuestion)
class ComprehensionQuestionAdmin(admin.ModelAdmin):
    """Comprehension Question admin."""
    list_display = ['article', 'question_type', 'difficulty', 'position', 'points']
    list_filter = ['question_type', 'difficulty', 'article__level']
    search_fields = ['question_text', 'article__title']
    raw_id_fields = ['article']


@admin.register(UserQuestionAnswer)
class UserQuestionAnswerAdmin(admin.ModelAdmin):
    """User Question Answer admin."""
    list_display = ['user', 'question', 'is_correct', 'points_earned', 'answered_at']
    list_filter = ['is_correct', 'answered_at']
    search_fields = ['user__email', 'question__question_text']
    raw_id_fields = ['user', 'question']
    date_hierarchy = 'answered_at'


@admin.register(ReadingChallenge)
class ReadingChallengeAdmin(admin.ModelAdmin):
    """Reading Challenge admin."""
    list_display = ['title', 'challenge_type', 'min_level', 'max_level', 'coin_reward', 'start_date', 'end_date', 'is_active']
    list_filter = ['challenge_type', 'min_level', 'max_level', 'is_active']
    search_fields = ['title', 'description']
    list_editable = ['is_active']
    date_hierarchy = 'start_date'


@admin.register(UserReadingChallenge)
class UserReadingChallengeAdmin(admin.ModelAdmin):
    """User Reading Challenge admin."""
    list_display = ['user', 'challenge', 'words_read', 'articles_read', 'score', 'is_completed', 'coins_earned']
    list_filter = ['is_completed', 'challenge__challenge_type']
    search_fields = ['user__email', 'challenge__title']
    raw_id_fields = ['user', 'challenge']
    ordering = ['-score']


@admin.register(ReadingGoal)
class ReadingGoalAdmin(admin.ModelAdmin):
    """Reading Goal admin."""
    list_display = ['user', 'goal_type', 'target_value', 'target_date', 'current_progress', 'is_completed']
    list_filter = ['goal_type', 'is_completed', 'target_date']
    search_fields = ['user__email', 'target_value']
    raw_id_fields = ['user']
    date_hierarchy = 'target_date'


@admin.register(ReadingStats)
class ReadingStatsAdmin(admin.ModelAdmin):
    """Reading Stats admin."""
    list_display = ['user', 'date', 'articles_read', 'words_read', 'time_spent_minutes', 'average_speed_wpm', 'accuracy_rate']
    list_filter = ['date', 'reading_streak']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'
