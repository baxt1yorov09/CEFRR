"""
Serializers for movies and books app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Movie, MovieSubtitle, UserMovieProgress, Book, UserBookProgress,
    BookChapter, MediaLibraryStats, MediaRecommendation
)


class MovieSerializer(serializers.ModelSerializer):
    """Serializer for movies."""
    duration_formatted = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Movie
        fields = [
            'id', 'title', 'original_title', 'description', 'year',
            'duration_minutes', 'duration_formatted', 'level', 'genres',
            'director', 'actors', 'writer', 'original_language',
            'available_subtitles', 'has_interactive_subtitles', 'poster_url',
            'backdrop_url', 'trailer_url', 'video_quality', 'vocabulary_difficulty',
            'speaking_speed', 'view_count', 'average_rating', 'is_premium',
            'created_at', 'published_at', 'is_bookmarked', 'user_progress'
        ]
    
    def get_duration_formatted(self, obj):
        """Format duration as HH:MM."""
        hours = obj.duration_minutes // 60
        minutes = obj.duration_minutes % 60
        if hours > 0:
            return f"{hours}h {minutes}m"
        return f"{minutes}m"
    
    def get_is_bookmarked(self, obj):
        """Check if movie is bookmarked by user."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserMovieProgress.objects.get(user=user, movie=obj)
                return progress.is_bookmarked
            except UserMovieProgress.DoesNotExist:
                return False
        return False
    
    def get_user_progress(self, obj):
        """Get user's watching progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserMovieProgress.objects.get(user=user, movie=obj)
                return {
                    'percentage_watched': progress.percentage_watched,
                    'current_position': progress.current_position,
                    'is_completed': progress.is_completed,
                    'user_rating': progress.user_rating
                }
            except UserMovieProgress.DoesNotExist:
                return None
        return None


class MovieDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for movies."""
    subtitles = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Movie
        fields = [
            'id', 'title', 'original_title', 'description', 'year',
            'duration_minutes', 'level', 'genres', 'director', 'actors',
            'writer', 'original_language', 'available_subtitles',
            'has_interactive_subtitles', 'poster_url', 'backdrop_url',
            'trailer_url', 'video_url', 'video_quality', 'vocabulary_difficulty',
            'speaking_speed', 'cultural_notes', 'historical_context',
            'idioms_expressions', 'view_count', 'completion_count',
            'average_rating', 'average_completion_rate', 'is_premium',
            'created_at', 'published_at', 'subtitles', 'user_progress'
        ]
    
    def get_subtitles(self, obj):
        """Get subtitles for the movie."""
        subtitles = obj.subtitles.filter(language='en').order_by('start_time')[:50]  # Limit for performance
        return MovieSubtitleSerializer(subtitles, many=True).data
    
    def get_user_progress(self, obj):
        """Get user's watching progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserMovieProgress.objects.get(user=user, movie=obj)
                return UserMovieProgressSerializer(progress).data
            except UserMovieProgress.DoesNotExist:
                return None
        return None


class MovieSubtitleSerializer(serializers.ModelSerializer):
    """Serializer for movie subtitles."""
    class Meta:
        model = MovieSubtitle
        fields = [
            'id', 'start_time', 'end_time', 'text', 'vocabulary_highlights',
            'grammar_notes', 'cultural_notes', 'difficulty_score', 'complex_words'
        ]


class UserMovieProgressSerializer(serializers.ModelSerializer):
    """Serializer for user movie progress."""
    movie = MovieSerializer(read_only=True)
    watch_time_formatted = serializers.SerializerMethodField()
    
    class Meta:
        model = UserMovieProgress
        fields = [
            'id', 'movie', 'current_position', 'percentage_watched',
            'last_position', 'started_at', 'last_watched_at',
            'total_watch_time', 'watch_time_formatted', 'is_completed',
            'is_bookmarked', 'user_rating', 'user_notes', 'vocabulary_learned',
            'phrases_learned', 'comprehension_score'
        ]
        read_only_fields = [
            'current_position', 'percentage_watched', 'total_watch_time',
            'is_completed'
        ]
    
    def get_watch_time_formatted(self, obj):
        """Format watch time."""
        if obj.total_watch_time:
            hours = obj.total_watch_time // 3600
            minutes = (obj.total_watch_time % 3600) // 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            return f"{minutes}m"
        return "0m"


class BookSerializer(serializers.ModelSerializer):
    """Serializer for books."""
    reading_time_formatted = serializers.SerializerMethodField()
    listening_time_formatted = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'subtitle', 'description', 'author', 'isbn',
            'publisher', 'publication_year', 'page_count', 'word_count',
            'level', 'book_type', 'genres', 'estimated_reading_time',
            'reading_time_formatted', 'estimated_listening_time',
            'listening_time_formatted', 'original_language',
            'available_languages', 'cover_url', 'has_interactive_glossary',
            'has_chapter_summaries', 'has_comprehension_questions',
            'vocabulary_difficulty', 'chapter_count', 'download_count',
            'read_count', 'average_rating', 'is_premium', 'created_at',
            'published_at', 'is_bookmarked', 'user_progress'
        ]
    
    def get_reading_time_formatted(self, obj):
        """Format reading time."""
        if obj.estimated_reading_time:
            hours = obj.estimated_reading_time // 60
            minutes = obj.estimated_reading_time % 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            return f"{minutes}m"
        return "Unknown"
    
    def get_listening_time_formatted(self, obj):
        """Format listening time."""
        if obj.estimated_listening_time:
            hours = obj.estimated_listening_time // 60
            minutes = obj.estimated_listening_time % 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            return f"{minutes}m"
        return "Unknown"
    
    def get_is_bookmarked(self, obj):
        """Check if book is bookmarked by user."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserBookProgress.objects.get(user=user, book=obj)
                return progress.is_bookmarked
            except UserBookProgress.DoesNotExist:
                return False
        return False
    
    def get_user_progress(self, obj):
        """Get user's reading progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserBookProgress.objects.get(user=user, book=obj)
                return {
                    'percentage_read': progress.percentage_read,
                    'current_page': progress.current_page,
                    'current_chapter': progress.current_chapter,
                    'is_completed': progress.is_completed,
                    'user_rating': progress.user_rating
                }
            except UserBookProgress.DoesNotExist:
                return None
        return None


class BookDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for books."""
    chapters = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'subtitle', 'description', 'author', 'isbn',
            'publisher', 'publication_year', 'page_count', 'word_count',
            'level', 'book_type', 'genres', 'estimated_reading_time',
            'estimated_listening_time', 'original_language',
            'available_languages', 'ebook_url', 'ebook_format',
            'audiobook_url', 'audiobook_duration', 'audio_quality',
            'cover_url', 'has_interactive_glossary', 'has_chapter_summaries',
            'has_comprehension_questions', 'vocabulary_difficulty',
            'chapter_count', 'table_of_contents', 'download_count',
            'read_count', 'average_rating', 'average_completion_rate',
            'is_premium', 'created_at', 'published_at', 'chapters',
            'user_progress'
        ]
    
    def get_chapters(self, obj):
        """Get book chapters."""
        chapters = obj.chapters.all().order_by('chapter_number')
        return BookChapterSerializer(chapters, many=True).data
    
    def get_user_progress(self, obj):
        """Get user's reading progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserBookProgress.objects.get(user=user, book=obj)
                return UserBookProgressSerializer(progress).data
            except UserBookProgress.DoesNotExist:
                return None
        return None


class BookChapterSerializer(serializers.ModelSerializer):
    """Serializer for book chapters."""
    class Meta:
        model = BookChapter
        fields = [
            'id', 'chapter_number', 'title', 'summary', 'content',
            'audio_url', 'audio_duration', 'vocabulary_highlights',
            'comprehension_questions', 'discussion_points', 'word_count',
            'difficulty_score'
        ]


class UserBookProgressSerializer(serializers.ModelSerializer):
    """Serializer for user book progress."""
    book = BookSerializer(read_only=True)
    reading_time_formatted = serializers.SerializerMethodField()
    listening_time_formatted = serializers.SerializerMethodField()
    
    class Meta:
        model = UserBookProgress
        fields = [
            'id', 'book', 'current_page', 'current_chapter',
            'percentage_read', 'current_position', 'current_audio_position',
            'audio_percentage_completed', 'started_at', 'last_read_at',
            'last_listened_at', 'total_reading_time', 'reading_time_formatted',
            'total_listening_time', 'listening_time_formatted', 'is_completed',
            'is_bookmarked', 'user_rating', 'user_notes', 'vocabulary_learned',
            'phrases_learned', 'comprehension_score'
        ]
        read_only_fields = [
            'current_page', 'percentage_read', 'total_reading_time',
            'total_listening_time', 'is_completed'
        ]
    
    def get_reading_time_formatted(self, obj):
        """Format reading time."""
        if obj.total_reading_time:
            hours = obj.total_reading_time // 3600
            minutes = (obj.total_reading_time % 3600) // 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            return f"{minutes}m"
        return "0m"
    
    def get_listening_time_formatted(self, obj):
        """Format listening time."""
        if obj.total_listening_time:
            hours = obj.total_listening_time // 3600
            minutes = (obj.total_listening_time % 3600) // 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            return f"{minutes}m"
        return "0m"


class MediaLibraryStatsSerializer(serializers.ModelSerializer):
    """Serializer for media library statistics."""
    class Meta:
        model = MediaLibraryStats
        fields = [
            'id', 'date', 'movies_watched', 'movie_time_minutes',
            'books_read', 'book_time_minutes', 'audiobooks_listened',
            'audiobook_time_minutes', 'vocabulary_learned', 'phrases_learned',
            'comprehension_score', 'current_streak', 'improvement_rate',
            'created_at', 'updated_at'
        ]


class MediaRecommendationSerializer(serializers.ModelSerializer):
    """Serializer for media recommendations."""
    movie = MovieSerializer(read_only=True)
    book = BookSerializer(read_only=True)
    
    class Meta:
        model = MediaRecommendation
        fields = [
            'id', 'content_type', 'movie', 'book', 'score', 'reason',
            'algorithm_version', 'is_viewed', 'is_interested', 'viewed_at',
            'created_at'
        ]


class MovieProgressUpdateSerializer(serializers.Serializer):
    """Serializer for updating movie progress."""
    movie_id = serializers.IntegerField()
    current_position = serializers.FloatField(min_value=0)
    watch_time_seconds = serializers.IntegerField(min_value=0)
    
    def validate_movie_id(self, value):
        """Validate movie exists."""
        try:
            Movie.objects.get(id=value)
        except Movie.DoesNotExist:
            raise serializers.ValidationError("Movie not found")
        return value


class BookProgressUpdateSerializer(serializers.Serializer):
    """Serializer for updating book progress."""
    book_id = serializers.IntegerField()
    progress_type = serializers.ChoiceField(choices=['reading', 'listening'])
    current_position = serializers.IntegerField(min_value=0)
    time_seconds = serializers.IntegerField(min_value=0)
    
    def validate_book_id(self, value):
        """Validate book exists."""
        try:
            Book.objects.get(id=value)
        except Book.DoesNotExist:
            raise serializers.ValidationError("Book not found")
        return value


class MediaStatsSummarySerializer(serializers.Serializer):
    """Serializer for media library statistics summary."""
    total_movies = serializers.IntegerField()
    total_books = serializers.IntegerField()
    total_audiobooks = serializers.IntegerField()
    total_watch_time = serializers.IntegerField()
    total_read_time = serializers.IntegerField()
    total_listen_time = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    vocabulary_learned = serializers.IntegerField()
    phrases_learned = serializers.IntegerField()
    average_rating = serializers.FloatField()
    completion_rate = serializers.FloatField()
