"""
Admin configuration for books app.
"""
from django.contrib import admin
from .models import (
    Book, ReadingProgress, BookNote, BookRating, Bookmark, VocabularyWord,
    ReadingChallenge, UserChallengeProgress, BookClub, DiscussionThread,
    DiscussionMessage, ReadingSession, Recommendation
)


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    """Book admin."""
    list_display = ['title', 'author', 'level', 'genre', 'average_rating', 'readers_count', 'is_premium', 'is_featured']
    list_filter = ['level', 'genre', 'is_premium', 'is_featured', 'is_active']
    search_fields = ['title', 'author', 'description']
    raw_id_fields = []
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'author', 'description', 'isbn', 'cover_image')
        }),
        ('Files', {
            'fields': ('ebook_file', 'audiobook_file', 'audio_sample')
        }),
        ('Metadata', {
            'fields': ('level', 'genre', 'pages', 'word_count', 'reading_time', 'language')
        }),
        ('Audiobook', {
            'fields': ('narrator', 'audio_duration')
        }),
        ('Series', {
            'fields': ('series_name', 'series_number')
        }),
        ('Pricing', {
            'fields': ('is_premium', 'unlock_price', 'subscription_required')
        }),
        ('Statistics', {
            'fields': ('readers_count', 'average_rating', 'rating_count', 'downloads_count')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured', 'is_recommended')
        }),
    )


@admin.register(ReadingProgress)
class ReadingProgressAdmin(admin.ModelAdmin):
    """Reading progress admin."""
    list_display = ['user', 'book', 'current_page', 'progress_percentage', 'time_spent', 'completed', 'last_read']
    list_filter = ['completed', 'font_size', 'font_type', 'background_color']
    search_fields = ['user__email', 'book__title']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'last_read'


@admin.register(BookNote)
class BookNoteAdmin(admin.ModelAdmin):
    """Book note admin."""
    list_display = ['user', 'book', 'page', 'highlight_color', 'note_type', 'is_public', 'created_at']
    list_filter = ['highlight_color', 'note_type', 'is_public']
    search_fields = ['user__email', 'book__title', 'note_text']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'


@admin.register(BookRating)
class BookRatingAdmin(admin.ModelAdmin):
    """Book rating admin."""
    list_display = ['user', 'book', 'rating', 'created_at']
    list_filter = ['rating']
    search_fields = ['user__email', 'book__title', 'review']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'


@admin.register(Bookmark)
class BookmarkAdmin(admin.ModelAdmin):
    """Bookmark admin."""
    list_display = ['user', 'book', 'page', 'note', 'created_at']
    search_fields = ['user__email', 'book__title', 'note']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'


@admin.register(VocabularyWord)
class VocabularyWordAdmin(admin.ModelAdmin):
    """Vocabulary word admin."""
    list_display = ['user', 'book', 'word', 'page', 'mastery_level', 'review_count', 'created_at']
    list_filter = ['mastery_level']
    search_fields = ['user__email', 'book__title', 'word', 'definition']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'


@admin.register(ReadingChallenge)
class ReadingChallengeAdmin(admin.ModelAdmin):
    """Reading challenge admin."""
    list_display = ['title', 'challenge_type', 'target_books', 'target_pages', 'coins_reward', 'is_active']
    list_filter = ['challenge_type', 'is_active']
    search_fields = ['title', 'description']
    date_hierarchy = 'start_date'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'challenge_type')
        }),
        ('Requirements', {
            'fields': ('target_books', 'target_pages', 'target_minutes', 'target_genres', 'target_levels')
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
    list_display = ['user', 'challenge', 'status', 'books_completed', 'pages_read', 'minutes_read', 'progress_percentage']
    list_filter = ['status']
    search_fields = ['user__email', 'challenge__title']
    raw_id_fields = ['user', 'challenge']
    date_hierarchy = 'completed_at'


@admin.register(BookClub)
class BookClubAdmin(admin.ModelAdmin):
    """Book club admin."""
    list_display = ['name', 'level', 'max_members', 'current_book', 'is_active']
    list_filter = ['level', 'is_active']
    search_fields = ['name', 'description']
    raw_id_fields = ['current_book', 'owner']
    date_hierarchy = 'created_at'


@admin.register(DiscussionThread)
class DiscussionThreadAdmin(admin.ModelAdmin):
    """Discussion thread admin."""
    list_display = ['book_club', 'book', 'title', 'chapter', 'is_active', 'is_pinned', 'created_by', 'created_at']
    list_filter = ['is_active', 'is_pinned']
    search_fields = ['title', 'description']
    raw_id_fields = ['book_club', 'book', 'created_by']
    date_hierarchy = 'created_at'


@admin.register(DiscussionMessage)
class DiscussionMessageAdmin(admin.ModelAdmin):
    """Discussion message admin."""
    list_display = ['thread', 'user', 'is_edited', 'created_at']
    list_filter = ['is_edited']
    search_fields = ['message']
    raw_id_fields = ['thread', 'user']
    date_hierarchy = 'created_at'


@admin.register(ReadingSession)
class ReadingSessionAdmin(admin.ModelAdmin):
    """Reading session admin."""
    list_display = ['user', 'book', 'duration_minutes', 'pages_read', 'is_audio_session', 'created_at']
    list_filter = ['is_audio_session']
    search_fields = ['user__email', 'book__title']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'


@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    """Recommendation admin."""
    list_display = ['user', 'book', 'reason', 'score', 'recommendation_type', 'is_viewed', 'created_at']
    list_filter = ['recommendation_type', 'is_viewed', 'is_dismissed']
    search_fields = ['user__email', 'book__title', 'reason']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'created_at'
