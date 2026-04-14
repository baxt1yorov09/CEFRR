"""
Models for movies and books library system.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import RegexValidator
import uuid

User = get_user_model()


class Movie(models.Model):
    """
    Movies with interactive subtitles and learning features.
    """
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    GENRES = [
        ('action', 'Action'),
        ('comedy', 'Comedy'),
        ('drama', 'Drama'),
        ('documentary', 'Documentary'),
        ('animation', 'Animation'),
        ('thriller', 'Thriller'),
        ('romance', 'Romance'),
        ('sci_fi', 'Science Fiction'),
        ('fantasy', 'Fantasy'),
        ('horror', 'Horror'),
        ('family', 'Family'),
        ('educational', 'Educational'),
    ]
    
    # TMDB Integration
    tmdb_id = models.IntegerField(unique=True, null=True, blank=True, help_text="TMDB movie ID")
    
    title = models.CharField(max_length=300)
    original_title = models.CharField(max_length=300, blank=True)
    description = models.TextField()
    
    # Metadata
    year = models.IntegerField()
    duration_minutes = models.IntegerField()
    level = models.CharField(max_length=2, choices=CEFR_LEVELS)
    genres = models.JSONField(default=list, blank=True)
    
    # Credits
    director = models.CharField(max_length=200, blank=True)
    actors = models.JSONField(default=list, blank=True)
    writer = models.CharField(max_length=200, blank=True)
    
    # Language and subtitles
    original_language = models.CharField(max_length=10, default='en')
    available_subtitles = models.JSONField(default=list, blank=True)
    has_interactive_subtitles = models.BooleanField(default=True)
    
    # Visual content
    poster_url = models.URLField(blank=True)
    backdrop_url = models.URLField(blank=True)
    trailer_url = models.URLField(blank=True)
    
    # Video files
    video_url = models.URLField(blank=True)
    video_quality = models.CharField(
        max_length=20,
        choices=[
            ('360p', '360p'),
            ('480p', '480p'),
            ('720p', '720p'),
            ('1080p', '1080p'),
            ('4k', '4K'),
        ],
        default='720p'
    )
    
    # Learning features
    vocabulary_difficulty = models.IntegerField(default=5, help_text="1-10")
    speaking_speed = models.CharField(
        max_length=20,
        choices=[
            ('slow', 'Slow'),
            ('normal', 'Normal'),
            ('fast', 'Fast'),
            ('variable', 'Variable'),
        ],
        default='normal'
    )
    
    # Cultural context
    cultural_notes = models.TextField(blank=True)
    historical_context = models.TextField(blank=True)
    idioms_expressions = models.JSONField(default=list, blank=True)
    
    # Statistics
    view_count = models.IntegerField(default=0)
    completion_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0.0)
    average_completion_rate = models.FloatField(default=0.0)
    
    # Status
    is_published = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    is_premium = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'movies'
        verbose_name = 'Movie'
        verbose_name_plural = 'Movies'
        indexes = [
            models.Index(fields=['level']),
            models.Index(fields=['genres']),
            models.Index(fields=['year']),
            models.Index(fields=['is_published']),
            models.Index(fields=['is_featured']),
        ]
        ordering = ['-published_at', '-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.year})"
    
    @property
    def completion_percentage(self):
        """Calculate completion percentage."""
        if self.view_count > 0:
            return (self.completion_count / self.view_count) * 100
        return 0


class MovieSubtitle(models.Model):
    """
    Interactive subtitles for movies.
    """
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE, related_name='subtitles')
    language = models.CharField(max_length=10, default='en')
    
    # Subtitle content
    start_time = models.FloatField(help_text="Start time in seconds")
    end_time = models.FloatField(help_text="End time in seconds")
    text = models.TextField()
    
    # Learning annotations
    vocabulary_highlights = models.JSONField(default=list, blank=True)
    grammar_notes = models.JSONField(default=list, blank=True)
    cultural_notes = models.TextField(blank=True)
    
    # Difficulty indicators
    difficulty_score = models.IntegerField(default=5, help_text="1-10")
    complex_words = models.JSONField(default=list, blank=True)
    
    class Meta:
        db_table = 'movie_subtitles'
        verbose_name = 'Movie Subtitle'
        verbose_name_plural = 'Movie Subtitles'
        indexes = [
            models.Index(fields=['movie', 'start_time']),
            models.Index(fields=['language']),
        ]
        ordering = ['movie', 'start_time']
    
    def __str__(self):
        return f"{self.movie.title} - {self.start_time:.2f}s"


class UserMovieProgress(models.Model):
    """
    Track user's movie watching progress.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='movie_progress')
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE, related_name='user_progress')
    
    # Progress tracking
    current_position = models.FloatField(default=0.0, help_text="Current position in seconds")
    percentage_watched = models.FloatField(default=0.0)
    last_position = models.FloatField(default=0.0)
    
    # Timing
    started_at = models.DateTimeField(auto_now_add=True)
    last_watched_at = models.DateTimeField(auto_now=True)
    total_watch_time = models.IntegerField(default=0)  # Seconds
    
    # Status
    is_completed = models.BooleanField(default=False)
    is_bookmarked = models.BooleanField(default=False)
    user_rating = models.IntegerField(null=True, blank=True)
    user_notes = models.TextField(blank=True)
    
    # Learning progress
    vocabulary_learned = models.JSONField(default=list, blank=True)
    phrases_learned = models.JSONField(default=list, blank=True)
    comprehension_score = models.IntegerField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_movie_progress'
        verbose_name = 'User Movie Progress'
        verbose_name_plural = 'User Movie Progress'
        unique_together = ['user', 'movie']
        indexes = [
            models.Index(fields=['user', 'last_watched_at']),
            models.Index(fields=['user', 'is_completed']),
            models.Index(fields=['movie']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.movie.title}"
    
    def update_progress(self, current_position, watch_time_seconds):
        """Update watching progress."""
        self.current_position = current_position
        self.total_watch_time += watch_time_seconds
        
        # Calculate percentage watched
        if self.movie.duration_minutes > 0:
            self.percentage_watched = min(100, (current_position / (self.movie.duration_minutes * 60)) * 100)
        
        # Check if completed
        if self.percentage_watched >= 90:
            self.is_completed = True
        
        self.save()


class Book(models.Model):
    """
    Books and audiobooks with learning features.
    """
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    BOOK_TYPES = [
        ('ebook', 'E-book'),
        ('audiobook', 'Audiobook'),
        ('both', 'E-book + Audiobook'),
    ]
    
    GENRES = [
        ('fiction', 'Fiction'),
        ('non_fiction', 'Non-Fiction'),
        ('biography', 'Biography'),
        ('science', 'Science'),
        ('history', 'History'),
        ('self_help', 'Self-Help'),
        ('business', 'Business'),
        ('travel', 'Travel'),
        ('children', 'Children'),
        ('young_adult', 'Young Adult'),
        ('academic', 'Academic'),
        ('poetry', 'Poetry'),
    ]
    
    title = models.CharField(max_length=300)
    subtitle = models.CharField(max_length=500, blank=True)
    description = models.TextField()
    
    # Metadata
    author = models.CharField(max_length=200)
    isbn = models.CharField(max_length=20, blank=True, unique=True)
    publisher = models.CharField(max_length=200, blank=True)
    publication_year = models.IntegerField()
    page_count = models.IntegerField(null=True, blank=True)
    word_count = models.IntegerField(default=0)
    
    # Level and type
    level = models.CharField(max_length=2, choices=CEFR_LEVELS)
    book_type = models.CharField(max_length=20, choices=BOOK_TYPES)
    genres = models.JSONField(default=list, blank=True)
    
    # Reading time
    estimated_reading_time = models.IntegerField(help_text="Minutes")
    estimated_listening_time = models.IntegerField(help_text="Minutes")
    
    # Language
    original_language = models.CharField(max_length=10, default='en')
    available_languages = models.JSONField(default=list, blank=True)
    
    # Content files
    ebook_url = models.URLField(blank=True)
    ebook_format = models.CharField(
        max_length=10,
        choices=[
            ('pdf', 'PDF'),
            ('epub', 'EPUB'),
            ('mobi', 'MOBI'),
            ('html', 'HTML'),
        ],
        blank=True
    )
    audiobook_url = models.URLField(blank=True)
    audiobook_duration = models.IntegerField(null=True, blank=True)  # Minutes
    audio_quality = models.CharField(
        max_length=20,
        choices=[
            ('low', 'Low'),
            ('medium', 'Medium'),
            ('high', 'High'),
        ],
        default='medium'
    )
    
    # Visual content
    cover_url = models.URLField(blank=True)
    
    # Learning features
    has_interactive_glossary = models.BooleanField(default=True)
    has_chapter_summaries = models.BooleanField(default=True)
    has_comprehension_questions = models.BooleanField(default=True)
    vocabulary_difficulty = models.IntegerField(default=5, help_text="1-10")
    
    # Content structure
    chapter_count = models.IntegerField(default=0)
    table_of_contents = models.JSONField(default=list, blank=True)
    
    # Statistics
    download_count = models.IntegerField(default=0)
    read_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0.0)
    average_completion_rate = models.FloatField(default=0.0)
    
    # Status
    is_published = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    is_premium = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'movies_books'
        verbose_name = 'Book'
        verbose_name_plural = 'Books'
        indexes = [
            models.Index(fields=['level']),
            models.Index(fields=['book_type']),
            models.Index(fields=['genres']),
            models.Index(fields=['author']),
            models.Index(fields=['is_published']),
            models.Index(fields=['is_featured']),
        ]
        ordering = ['-published_at', '-created_at']
    
    def __str__(self):
        return f"{self.title} by {self.author}"


class UserBookProgress(models.Model):
    """
    Track user's book reading progress.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='book_progress')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='user_progress')
    
    # Reading progress
    current_page = models.IntegerField(default=0)
    current_chapter = models.IntegerField(default=0)
    percentage_read = models.FloatField(default=0.0)
    current_position = models.IntegerField(default=0)  # Character position for ebooks
    
    # Listening progress (for audiobooks)
    current_audio_position = models.FloatField(default=0.0)  # Seconds
    audio_percentage_completed = models.FloatField(default=0.0)
    
    # Timing
    started_at = models.DateTimeField(auto_now_add=True)
    last_read_at = models.DateTimeField(auto_now=True)
    last_listened_at = models.DateTimeField(null=True, blank=True)
    total_reading_time = models.IntegerField(default=0)  # Seconds
    total_listening_time = models.IntegerField(default=0)  # Seconds
    
    # Status
    is_completed = models.BooleanField(default=False)
    is_bookmarked = models.BooleanField(default=False)
    user_rating = models.IntegerField(null=True, blank=True)
    user_notes = models.TextField(blank=True)
    
    # Learning progress
    vocabulary_learned = models.JSONField(default=list, blank=True)
    phrases_learned = models.JSONField(default=list, blank=True)
    comprehension_score = models.IntegerField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_book_progress'
        verbose_name = 'User Book Progress'
        verbose_name_plural = 'User Book Progress'
        unique_together = ['user', 'book']
        indexes = [
            models.Index(fields=['user', 'last_read_at']),
            models.Index(fields=['user', 'is_completed']),
            models.Index(fields=['book']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title}"
    
    def update_reading_progress(self, pages_read, reading_time_seconds):
        """Update reading progress."""
        self.current_page += pages_read
        self.total_reading_time += reading_time_seconds
        
        # Calculate percentage read
        if self.book.page_count > 0:
            self.percentage_read = min(100, (self.current_page / self.book.page_count) * 100)
        
        # Check if completed
        if self.percentage_read >= 90:
            self.is_completed = True
        
        self.save()
    
    def update_listening_progress(self, audio_position, listening_time_seconds):
        """Update listening progress."""
        self.current_audio_position = audio_position
        self.total_listening_time += listening_time_seconds
        
        # Calculate audio percentage
        if self.book.audiobook_duration and self.book.audiobook_duration > 0:
            self.audio_percentage_completed = min(100, (audio_position / (self.book.audiobook_duration * 60)) * 100)
        
        self.save()


class BookChapter(models.Model):
    """
    Book chapters with learning content.
    """
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='chapters')
    
    # Chapter info
    chapter_number = models.IntegerField()
    title = models.CharField(max_length=300)
    summary = models.TextField(blank=True)
    
    # Content
    content = models.TextField(blank=True)  # For ebooks
    audio_url = models.URLField(blank=True)  # For audiobooks
    audio_duration = models.IntegerField(null=True, blank=True)  # Seconds
    
    # Learning features
    vocabulary_highlights = models.JSONField(default=list, blank=True)
    comprehension_questions = models.JSONField(default=list, blank=True)
    discussion_points = models.JSONField(default=list, blank=True)
    
    # Metadata
    word_count = models.IntegerField(default=0)
    difficulty_score = models.IntegerField(default=5, help_text="1-10")
    
    class Meta:
        db_table = 'book_chapters'
        verbose_name = 'Book Chapter'
        verbose_name_plural = 'Book Chapters'
        unique_together = ['book', 'chapter_number']
        indexes = [
            models.Index(fields=['book', 'chapter_number']),
        ]
        ordering = ['book', 'chapter_number']
    
    def __str__(self):
        return f"{self.book.title} - Chapter {self.chapter_number}"


class MediaLibraryStats(models.Model):
    """
    User's media library statistics.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='library_stats')
    date = models.DateField()
    
    # Movie stats
    movies_watched = models.IntegerField(default=0)
    movie_time_minutes = models.IntegerField(default=0)
    
    # Book stats
    books_read = models.IntegerField(default=0)
    book_time_minutes = models.IntegerField(default=0)
    audiobooks_listened = models.IntegerField(default=0)
    audiobook_time_minutes = models.IntegerField(default=0)
    
    # Learning stats
    vocabulary_learned = models.IntegerField(default=0)
    phrases_learned = models.IntegerField(default=0)
    comprehension_score = models.FloatField(default=0.0)
    
    # Progress indicators
    current_streak = models.IntegerField(default=0)
    improvement_rate = models.FloatField(default=0.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'media_library_stats'
        verbose_name = 'Media Library Stats'
        verbose_name_plural = 'Media Library Stats'
        unique_together = ['user', 'date']
        indexes = [
            models.Index(fields=['user', 'date']),
        ]


class MediaRecommendation(models.Model):
    """
    Personalized media recommendations.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='media_recommendations')
    
    # Content
    content_type = models.CharField(
        max_length=10,
        choices=[
            ('movie', 'Movie'),
            ('book', 'Book'),
        ]
    )
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE, null=True, blank=True)
    book = models.ForeignKey(Book, on_delete=models.CASCADE, null=True, blank=True)
    
    # Recommendation data
    score = models.FloatField(help_text="Recommendation score 0-100")
    reason = models.TextField(blank=True)
    algorithm_version = models.CharField(max_length=20, default='v1.0')
    
    # Status
    is_viewed = models.BooleanField(default=False)
    is_interested = models.BooleanField(null=True, blank=True)
    viewed_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'media_recommendations'
        verbose_name = 'Media Recommendation'
        verbose_name_plural = 'Media Recommendations'
        indexes = [
            models.Index(fields=['user', 'score']),
            models.Index(fields=['content_type']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-score', '-created_at']
    
    def __str__(self):
        if self.movie:
            return f"{self.user.email} - {self.movie.title}"
        elif self.book:
            return f"{self.user.email} - {self.book.title}"
        return f"{self.user.email} - Unknown content"
