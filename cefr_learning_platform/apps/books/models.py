"""
Models for books and audiobooks library.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Book(models.Model):
    """Book model for e-books and audiobooks."""
    LEVEL_CHOICES = [
        ('A1', 'A1 Beginner'),
        ('A2', 'A2 Elementary'),
        ('B1', 'B1 Intermediate'),
        ('B2', 'B2 Upper-Intermediate'),
        ('C1', 'C1 Advanced'),
        ('C2', 'C2 Proficiency'),
    ]
    
    GENRE_CHOICES = [
        ('fiction', 'Fiction'),
        ('non_fiction', 'Non-Fiction'),
        ('mystery', 'Mystery & Thriller'),
        ('romance', 'Romance'),
        ('science_fiction', 'Science Fiction'),
        ('fantasy', 'Fantasy'),
        ('biography', 'Biography'),
        ('history', 'History'),
        ('science', 'Science'),
        ('self_help', 'Self-Help'),
        ('business', 'Business & Career'),
        ('education', 'Education'),
        ('philosophy', 'Philosophy'),
        ('classic', 'Classic Literature'),
        ('young_adult', 'Young Adult'),
        ('children', 'Children'),
    ]
    
    # Basic Information
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    description = models.TextField()
    isbn = models.CharField(max_length=20, unique=True, blank=True)
    
    # Files
    cover_image = models.ImageField(upload_to='book_covers/')
    ebook_file = models.FileField(upload_to='ebooks/', null=True, blank=True)
    audiobook_file = models.FileField(upload_to='audiobooks/', null=True, blank=True)
    
    # Metadata
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    genre = models.CharField(max_length=50, choices=GENRE_CHOICES)
    pages = models.IntegerField(null=True, blank=True)
    word_count = models.IntegerField(null=True, blank=True)
    reading_time = models.IntegerField(null=True, blank=True)  # minutes
    language = models.CharField(max_length=10, default='en')
    
    # Audiobook specific
    narrator = models.CharField(max_length=100, blank=True)
    audio_duration = models.IntegerField(null=True, blank=True)  # seconds
    audio_sample = models.FileField(upload_to='audio_samples/', null=True, blank=True)
    
    # Series information
    series_name = models.CharField(max_length=100, blank=True)
    series_number = models.IntegerField(null=True, blank=True)
    
    # Premium/Pricing
    is_premium = models.BooleanField(default=False)
    unlock_price = models.IntegerField(default=0)  # in coins
    subscription_required = models.BooleanField(default=False)
    
    # Statistics
    readers_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0)
    rating_count = models.IntegerField(default=0)
    downloads_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    is_recommended = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'books'
        verbose_name = 'Book'
        verbose_name_plural = 'Books'
        indexes = [
            models.Index(['level', 'genre'], name='books_level_genre_idx'),
            models.Index(['is_active', 'is_featured'], name='books_active_featured_idx'),
            models.Index(['average_rating'], name='books_average_rating_idx'),
            models.Index(['created_at'], name='books_created_at_idx'),
        ]
        ordering = ['-average_rating', 'title']
    
    def __str__(self):
        return f"{self.title} by {self.author}"
    
    def get_level_display(self):
        """Get display name for CEFR level."""
        return dict(self.LEVEL_CHOICES).get(self.level, self.level)
    
    def get_genre_display(self):
        """Get display name for genre."""
        return dict(self.GENRE_CHOICES).get(self.genre, self.genre)
    
    def get_audio_duration_display(self):
        """Get formatted audio duration."""
        if self.audio_duration:
            hours = self.audio_duration // 3600
            minutes = (self.audio_duration % 3600) // 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            else:
                return f"{minutes}m"
        return "N/A"
    
    def update_rating(self):
        """Update average rating."""
        if self.rating_count > 0:
            ratings = BookRating.objects.filter(book=self)
            total = ratings.aggregate(total=models.Sum('rating'))['total'] or 0
            self.average_rating = total / self.rating_count
            self.save(update_fields=['average_rating'])


class ReadingProgress(models.Model):
    """Track user's reading progress for each book."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='books_reading_progress')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='reading_progress')
    
    # Progress tracking
    current_page = models.IntegerField(default=1)
    progress_percentage = models.FloatField(default=0)
    time_spent = models.IntegerField(default=0)  # minutes
    completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Reading settings
    FONT_SIZE_CHOICES = [
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
    ]
    
    font_size = models.CharField(
        max_length=10,
        choices=FONT_SIZE_CHOICES,
        default='medium'
    )
    FONT_TYPE_CHOICES = [
        ('serif', 'Serif'),
        ('sans-serif', 'Sans-serif'),
        ('monospace', 'Monospace'),
    ]
    font_type = models.CharField(
        max_length=10,
        choices=FONT_TYPE_CHOICES,
        default='serif'
    )
    
    BACKGROUND_COLOR_CHOICES = [
        ('white', 'White'),
        ('sepia', 'Sepia'),
        ('night', 'Night mode'),
    ]

    background_color = models.CharField(
        max_length=20,
        choices=BACKGROUND_COLOR_CHOICES,
        default='white'
    )
    line_spacing = models.FloatField(default=1.5)
    
    # Last position
    last_read = models.DateTimeField(auto_now=True)
    last_position = models.JSONField(default=dict, blank=True)  # scroll position
    
    class Meta:
        db_table = 'reading_progress'
        verbose_name = 'Reading Progress'
        verbose_name_plural = 'Reading Progress'
        unique_together = ('user', 'book')
        indexes = [
            models.Index(['user', 'completed'], name='books_user_completed_idx'),
            models.Index(['completed_at'], name='books_completed_at_idx'),
            models.Index(['progress_percentage'], name='books_progress_percentage_idx'),
        ]
        ordering = ['-last_read']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title}"
    
    def update_progress(self):
        """Update progress percentage."""
        if self.book.pages and self.book.pages > 0:
            self.progress_percentage = (self.current_page / self.book.pages) * 100
        
        if self.progress_percentage >= 100 and not self.completed:
            self.completed = True
            self.completed_at = timezone.now()
        
        self.save(update_fields=['progress_percentage', 'completed', 'completed_at'])
    
    def add_reading_time(self, minutes):
        """Add reading time."""
        self.time_spent += minutes
        self.last_read = timezone.now()
        self.save(update_fields=['time_spent', 'last_read'])


class BookNote(models.Model):
    """User notes and highlights for books."""
    HIGHLIGHT_COLORS = [    
        ('yellow', 'Yellow - New vocabulary'),
        ('green', 'Green - Interesting phrases'),
        ('blue', 'Blue - Important plot points'),
        ('pink', 'Pink - Beautiful sentences'),
        ('orange', 'Orange - Questions'),
        ('purple', 'Purple - Personal thoughts'),
    ]

    NOTE_TYPE_CHOICES = [
        ('highlight', 'Highlight'),
        ('note', 'Note'),
        ('question', 'Question'),
        ('vocabulary', 'Vocabulary'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='book_notes')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='book_notes')

    # Note content
    page = models.IntegerField()
    note_text = models.TextField()
    highlight_text = models.TextField(blank=True)
    highlight_color = models.CharField(max_length=20, choices=HIGHLIGHT_COLORS, default='yellow')
    
    # Note type
    note_type = models.CharField(
        max_length=20,
        choices=NOTE_TYPE_CHOICES,
        default='note'
    )
    
    # Position
    start_position = models.IntegerField(default=0)
    end_position = models.IntegerField(default=0)
    
    # Metadata
    is_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'book_notes'
        verbose_name = 'Book Note'
        verbose_name_plural = 'Book Notes'
        indexes = [
            models.Index(['user', 'book'], name='book_notes_user_book_idx'),
            models.Index(['book', 'page'], name='book_notes_book_page_idx'),
            models.Index(['highlight_color'], name='book_notes_highlight_color_idx'),
            models.Index(['created_at'], name='book_notes_created_at_idx'),
        ]
        ordering = ['book', 'page']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title} - Page {self.page}"


class BookRating(models.Model):
    """User ratings for books."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='book_ratings')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='book_ratings')
    
    rating = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    review = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'book_ratings'
        verbose_name = 'Book Rating'
        verbose_name_plural = 'Book Ratings'
        unique_together = ('user', 'book')
        indexes = [
            models.Index(['book', 'rating'], name='book_ratings_book_rating_idx'),
            models.Index(['created_at'], name='book_ratings_created_at_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title} - {self.rating} stars"


class Bookmark(models.Model):
    """Bookmarks for e-books."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookmarks')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='bookmarks')
    
    page = models.IntegerField()
    position = models.JSONField(default=dict, blank=True)  # scroll position
    note = models.CharField(max_length=200, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'bookmarks'
        verbose_name = 'Bookmark'
        verbose_name_plural = 'Bookmarks'
        unique_together = ('user', 'book', 'page')
        indexes = [
            models.Index(['user', 'book'], name='bookmarks_user_book_idx'),
            models.Index(['created_at'], name='bookmarks_created_at_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title} - Page {self.page}"


class VocabularyWord(models.Model):
    """Vocabulary words learned from books."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='vocabulary_words')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='vocabulary_words')
    
    # Word information
    word = models.CharField(max_length=100)
    definition = models.TextField()
    pronunciation = models.CharField(max_length=200, blank=True)
    example_sentence = models.TextField()
    
    # Context
    page = models.IntegerField()
    context = models.TextField(blank=True)
    
    # Learning tracking
    mastery_level = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'books_vocabulary_words'
        verbose_name = 'Vocabulary Word'
        verbose_name_plural = 'Vocabulary Words'
        indexes = [
            models.Index(['user', 'word'], name='books_vocab_user_word_idx'),
            models.Index(['book', 'page'], name='books_vocab_book_page_idx'),
            models.Index(['mastery_level'], name='books_vocab_mastery_idx'),
            models.Index(['created_at'], name='books_vocab_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.word}"
    
    def increment_mastery(self):
        """Increment mastery level."""
        self.mastery_level = min(1.0, self.mastery_level + 0.1)
        self.review_count += 1
        self.last_reviewed = timezone.now()
        self.save(update_fields=['mastery_level', 'review_count', 'last_reviewed'])


class ReadingChallenge(models.Model):
    """Reading challenges for users."""
    CHALLENGE_TYPES = [
        ('monthly', 'Monthly Challenge'),
        ('genre', 'Genre Challenge'),
        ('level', 'Level Challenge'),
        ('streak', 'Reading Streak'),
        ('pages', 'Pages Challenge'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    challenge_type = models.CharField(max_length=20, choices=CHALLENGE_TYPES)
    
    # Challenge requirements
    target_books = models.IntegerField(default=1)
    target_pages = models.IntegerField(default=0)
    target_minutes = models.IntegerField(default=0)
    target_genres = models.JSONField(default=list, blank=True)
    target_levels = models.JSONField(default=list, blank=True)
    
    # Rewards
    coins_reward = models.IntegerField(default=0)
    badge_name = models.CharField(max_length=100, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    start_date = models.DateTimeField(null=True, blank=True)
    end_date = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'books_reading_challenges'
        verbose_name = 'Reading Challenge'
        verbose_name_plural = 'Reading Challenges'
        indexes = [
            models.Index(['challenge_type', 'is_active'], name='books_challenge_type_idx'),
            models.Index(['is_active'], name='books_challenge_active_idx'),
            models.Index(['start_date', 'end_date'], name='books_challenge_date_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title}"


class UserChallengeProgress(models.Model):
    """User progress in reading challenges."""
    STATUS_CHOICES = [
        ('not_started', 'Not Started'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenge_progress')
    challenge = models.ForeignKey(ReadingChallenge, on_delete=models.CASCADE, related_name='user_progress')
    
    # Progress tracking
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='not_started')
    books_completed = models.IntegerField(default=0)
    pages_read = models.IntegerField(default=0)
    minutes_read = models.IntegerField(default=0)
    
    # Progress details
    progress_percentage = models.FloatField(default=0)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    started_at = models.DateTimeField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_challenge_progress'
        verbose_name = 'User Challenge Progress'
        verbose_name_plural = 'User Challenge Progress'
        unique_together = ('user', 'challenge')
        indexes = [
            models.Index(['user', 'status'], name='books_user_status_idx'),
            models.Index(['challenge', 'status'], name='books_challenge_status_idx'),
            models.Index(['completed_at'], name='books_challenge_completed_idx'),
        ]
        ordering = ['-updated_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.challenge.title}"


class BookClub(models.Model):
    """Book clubs for group reading activities."""
    name = models.CharField(max_length=100)
    description = models.TextField()
    
    # Club settings
    level = models.CharField(max_length=2, choices=Book.LEVEL_CHOICES)
    max_members = models.IntegerField(default=50)
    is_public = models.BooleanField(default=False)
    
    # Current book
    current_book = models.ForeignKey(Book, on_delete=models.SET_NULL, null=True, related_name='clubs')
    current_chapter = models.IntegerField(default=1)
    
    # Meeting schedule
    meeting_day = models.CharField(
        max_length=10,
        choices=[
            ('monday', 'Monday'),
            ('tuesday', 'Tuesday'),
            ('wednesday', 'Wednesday'),
            ('thursday', 'Thursday'),
            ('friday', 'Friday'),
            ('saturday', 'Saturday'),
            ('sunday', 'Sunday'),
        ]
    )
    meeting_time = models.TimeField()
    
    # Members
    members = models.ManyToManyField(User, related_name='book_clubs')
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='owned_clubs')
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'book_clubs'
        verbose_name = 'Book Club'
        verbose_name_plural = 'Book Clubs'
        indexes = [
            models.Index(['level', 'is_active'], name='book_clubs_level_active_idx'),
            models.Index(['is_active'], name='book_clubs_active_idx'),
            models.Index(['created_at'], name='book_clubs_created_at_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name}"
    
    def get_member_count(self):
        """Get number of members."""
        return self.members.count()
    
    def add_member(self, user):
        """Add user to book club."""
        if self.members.count() < self.max_members:
            self.members.add(user)
            return True
        return False


class DiscussionThread(models.Model):
    """Discussion threads for book clubs."""
    book_club = models.ForeignKey(BookClub, on_delete=models.CASCADE, related_name='discussions')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='discussions')
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    chapter = models.IntegerField(default=1)
    
    # Discussion settings
    is_active = models.BooleanField(default=True)
    is_pinned = models.BooleanField(default=False)
    
    # Creator
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='created_discussions')
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'discussion_threads'
        verbose_name = 'Discussion Thread'
        verbose_name_plural = 'Discussion Threads'
        indexes = [
            models.Index(['book_club', 'is_active'], name='books_club_active_idx'),
            models.Index(['book', 'chapter'], name='books_book_chapter_idx'),
            models.Index(['is_pinned', 'created_at'], name='books_pinned_created_idx'),
        ]
        ordering = ['-is_pinned', '-updated_at']
    
    def __str__(self):
        return f"{self.book_club.name} - {self.title}"


class DiscussionMessage(models.Model):
    """Messages in discussion threads."""
    thread = models.ForeignKey(DiscussionThread, on_delete=models.CASCADE, related_name='messages')
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='discussion_messages')
    message = models.TextField()
    
    # Message metadata
    is_edited = models.BooleanField(default=False)
    edited_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'discussion_messages'
        verbose_name = 'Discussion Message'
        verbose_name_plural = 'Discussion Messages'
        indexes = [
            models.Index(['thread', 'created_at'], name='books_thread_created_idx'),
            models.Index(['user', 'created_at'], name='books_user_created_idx'),
        ]
        ordering = ['created_at']
    
    def __str__(self):
        return f"{self.thread.title} - {self.user.email}"


class ReadingSession(models.Model):
    """Track individual reading sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reading_sessions')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='reading_sessions')
    
    # Session details
    start_time = models.DateTimeField()
    end_time = models.DateTimeField(null=True, blank=True)
    duration_minutes = models.IntegerField(default=0)
    pages_read = models.IntegerField(default=0)
    
    # Reading speed
    words_per_minute = models.FloatField(null=True, blank=True)
    comprehension_score = models.FloatField(null=True, blank=True)
    
    # Audio session (for audiobooks)
    is_audio_session = models.BooleanField(default=False)
    playback_speed = models.FloatField(default=1.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'reading_sessions'
        verbose_name = 'Reading Session'
        verbose_name_plural = 'Reading Sessions'
        indexes = [
            models.Index(['user', 'created_at'], name='books_session_user_idx'),
            models.Index(['book', 'created_at'], name='books_session_book_idx'),
            models.Index(['is_audio_session'], name='books_session_audio_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title} - {self.duration_minutes} min"


class Recommendation(models.Model):
    """Book recommendations for users."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='books_recommendations')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='recommendations')
    
    # Recommendation details
    reason = models.CharField(max_length=200)
    score = models.FloatField(default=0.0)
    
    # Recommendation type
    recommendation_type = models.CharField(
        max_length=20,
        choices=[
            ('level', 'Level-based'),
            ('genre', 'Genre-based'),
            ('similar', 'Similar books'),
            ('popular', 'Popular'),
            ('trending', 'Trending'),
        ],
        default='level'
    )
    
    # Status
    is_viewed = models.BooleanField(default=False)
    is_dismissed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'books_recommendations'
        verbose_name = 'Recommendation'
        verbose_name_plural = 'Recommendations'
        indexes = [
            models.Index(['user', 'recommendation_type'], name='recommendations_user_type_idx'),
            models.Index(['score'], name='recommendations_score_idx'),
            models.Index(['is_viewed'], name='recommendations_viewed_idx'),
            models.Index(['created_at'], name='recommendations_created_idx'),
        ]
        ordering = ['-score', '-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.book.title} ({self.reason})"
