"""
Admin configuration for movies and books app.
"""
from django.contrib import admin
from .models import (
    Movie, MovieSubtitle, UserMovieProgress, Book, UserBookProgress,
    BookChapter, MediaLibraryStats, MediaRecommendation
)


@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    """Movie admin."""
    list_display = ['title', 'year', 'level', 'duration_minutes', 'view_count', 'average_rating', 'is_published', 'is_featured']
    list_filter = ['level', 'genres', 'is_published', 'is_featured', 'year']
    search_fields = ['title', 'description', 'director', 'actors']
    list_editable = ['is_published', 'is_featured']
    # filter_horizontal = ['genres']  # genres is JSONField, not ManyToMany
    date_hierarchy = 'published_at'


@admin.register(MovieSubtitle)
class MovieSubtitleAdmin(admin.ModelAdmin):
    """Movie Subtitle admin."""
    list_display = ['movie', 'language', 'start_time', 'end_time', 'difficulty_score']
    list_filter = ['language', 'difficulty_score', 'movie__level']
    search_fields = ['movie__title', 'text']
    raw_id_fields = ['movie']


@admin.register(UserMovieProgress)
class UserMovieProgressAdmin(admin.ModelAdmin):
    """User Movie Progress admin."""
    list_display = ['user', 'movie', 'percentage_watched', 'is_completed', 'is_bookmarked', 'last_watched_at']
    list_filter = ['is_completed', 'is_bookmarked', 'last_watched_at']
    search_fields = ['user__email', 'movie__title']
    raw_id_fields = ['user', 'movie']
    date_hierarchy = 'last_watched_at'


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    """Book admin."""
    list_display = ['title', 'author', 'level', 'book_type', 'page_count', 'read_count', 'average_rating', 'is_published', 'is_featured']
    list_filter = ['level', 'book_type', 'genres', 'is_published', 'is_featured', 'publication_year']
    search_fields = ['title', 'description', 'author', 'isbn']
    list_editable = ['is_published', 'is_featured']
    # filter_horizontal = ['genres']  # genres is JSONField, not ManyToMany
    date_hierarchy = 'published_at'


@admin.register(UserBookProgress)
class UserBookProgressAdmin(admin.ModelAdmin):
    """User Book Progress admin."""
    list_display = ['user', 'book', 'percentage_read', 'current_page', 'is_completed', 'is_bookmarked', 'last_read_at']
    list_filter = ['is_completed', 'is_bookmarked', 'last_read_at']
    search_fields = ['user__email', 'book__title']
    raw_id_fields = ['user', 'book']
    date_hierarchy = 'last_read_at'


@admin.register(BookChapter)
class BookChapterAdmin(admin.ModelAdmin):
    """Book Chapter admin."""
    list_display = ['book', 'chapter_number', 'title', 'word_count', 'difficulty_score']
    list_filter = ['difficulty_score', 'book__level']
    search_fields = ['book__title', 'title', 'summary']
    raw_id_fields = ['book']


@admin.register(MediaLibraryStats)
class MediaLibraryStatsAdmin(admin.ModelAdmin):
    """Media Library Stats admin."""
    list_display = ['user', 'date', 'movies_watched', 'books_read', 'audiobooks_listened', 'vocabulary_learned']
    list_filter = ['date', 'current_streak']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'date'


@admin.register(MediaRecommendation)
class MediaRecommendationAdmin(admin.ModelAdmin):
    """Media Recommendation admin."""
    list_display = ['user', 'content_type', 'movie', 'book', 'score', 'is_viewed', 'is_interested', 'created_at']
    list_filter = ['content_type', 'is_viewed', 'is_interested', 'created_at']
    search_fields = ['user__email', 'movie__title', 'book__title']
    raw_id_fields = ['user', 'movie', 'book']
    date_hierarchy = 'created_at'
