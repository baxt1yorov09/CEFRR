"""
Serializers for books and audiobooks library.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Book, ReadingProgress, BookNote, BookRating, Bookmark, VocabularyWord,
    ReadingChallenge, UserChallengeProgress, BookClub, DiscussionThread,
    DiscussionMessage, ReadingSession, Recommendation
)
from django.contrib.auth import get_user_model

User = get_user_model()


class BookSerializer(serializers.ModelSerializer):
    """Serializer for books."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    genre_display = serializers.CharField(source='get_genre_display', read_only=True)
    audio_duration_display = serializers.CharField(source='get_audio_duration_display', read_only=True)
    average_rating = serializers.FloatField(read_only=True)
    readers_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'author', 'description', 'isbn', 'cover_image',
            'ebook_file', 'audiobook_file', 'level', 'level_display',
            'genre', 'genre_display', 'pages', 'word_count', 'reading_time',
            'language', 'narrator', 'audio_duration', 'audio_duration_display',
            'audio_sample', 'series_name', 'series_number', 'is_premium',
            'unlock_price', 'subscription_required', 'readers_count',
            'average_rating', 'rating_count', 'downloads_count',
            'is_active', 'is_featured', 'is_recommended',
            'created_at', 'updated_at'
        ]


class BookListSerializer(serializers.ModelSerializer):
    """Simplified book serializer for lists."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    genre_display = serializers.CharField(source='get_genre_display', read_only=True)
    average_rating = serializers.FloatField(read_only=True)
    
    class Meta:
        model = Book
        fields = [
            'id', 'title', 'author', 'cover_image', 'level', 'level_display',
            'genre', 'genre_display', 'average_rating', 'is_premium',
            'is_featured', 'is_recommended'
        ]


class ReadingProgressSerializer(serializers.ModelSerializer):
    """Serializer for reading progress."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    book_author = serializers.CharField(source='book.author', read_only=True)
    book_cover = serializers.ImageField(source='book.cover_image', read_only=True)
    
    class Meta:
        model = ReadingProgress
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'book_author',
            'book_cover', 'current_page', 'progress_percentage', 'time_spent',
            'completed', 'completed_at', 'font_size', 'font_type',
            'background_color', 'line_spacing', 'last_read', 'last_position'
        ]
        read_only_fields = ['user', 'book']


class BookNoteSerializer(serializers.ModelSerializer):
    """Serializer for book notes."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    highlight_color_display = serializers.CharField(source='get_highlight_color_display', read_only=True)
    
    class Meta:
        model = BookNote
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'page',
            'note_text', 'highlight_text', 'highlight_color', 'highlight_color_display',
            'note_type', 'start_position', 'end_position', 'is_public',
            'created_at'
        ]
        read_only_fields = ['user', 'book', 'created_at']


class BookRatingSerializer(serializers.ModelSerializer):
    """Serializer for book ratings."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = BookRating
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'rating',
            'review', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'book', 'created_at', 'updated_at']


class BookmarkSerializer(serializers.ModelSerializer):
    """Serializer for bookmarks."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = Bookmark
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'page',
            'position', 'note', 'created_at'
        ]
        read_only_fields = ['user', 'book', 'created_at']


class VocabularyWordSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary words."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = VocabularyWord
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'word',
            'definition', 'pronunciation', 'example_sentence', 'page',
            'context', 'mastery_level', 'review_count', 'last_reviewed',
            'created_at'
        ]
        read_only_fields = ['user', 'book', 'created_at']


class ReadingChallengeSerializer(serializers.ModelSerializer):
    """Serializer for reading challenges."""
    challenge_type_display = serializers.CharField(source='get_challenge_type_display', read_only=True)
    participants_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ReadingChallenge
        fields = [
            'id', 'title', 'description', 'challenge_type', 'challenge_type_display',
            'target_books', 'target_pages', 'target_minutes', 'target_genres',
            'target_levels', 'coins_reward', 'badge_name', 'is_active',
            'start_date', 'end_date', 'participants_count', 'created_at'
        ]
    
    def get_participants_count(self, obj):
        """Get number of participants."""
        return UserChallengeProgress.objects.filter(challenge=obj).count()


class UserChallengeProgressSerializer(serializers.ModelSerializer):
    """Serializer for user challenge progress."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    challenge_title = serializers.CharField(source='challenge.title', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = UserChallengeProgress
        fields = [
            'id', 'user', 'user_email', 'challenge', 'challenge_title',
            'status', 'status_display', 'books_completed', 'pages_read',
            'minutes_read', 'progress_percentage', 'completed_at',
            'started_at', 'updated_at'
        ]
        read_only_fields = ['user', 'challenge', 'completed_at', 'updated_at']


class BookClubSerializer(serializers.ModelSerializer):
    """Serializer for book clubs."""
    owner_email = serializers.CharField(source='owner.email', read_only=True)
    current_book_title = serializers.CharField(source='current_book.title', read_only=True)
    member_count = serializers.SerializerMethodField()
    
    class Meta:
        model = BookClub
        fields = [
            'id', 'name', 'description', 'level', 'max_members', 'is_public',
            'current_book', 'current_book_title', 'current_chapter',
            'meeting_day', 'meeting_time', 'member_count', 'owner_email',
            'is_active', 'created_at'
        ]
        read_only_fields = ['owner', 'created_at']
    
    def get_member_count(self, obj):
        """Get number of members."""
        return obj.get_member_count()


class DiscussionThreadSerializer(serializers.ModelSerializer):
    """Serializer for discussion threads."""
    book_club_name = serializers.CharField(source='book_club.name', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    created_by_email = serializers.CharField(source='created_by.email', read_only=True)
    message_count = serializers.SerializerMethodField()
    
    class Meta:
        model = DiscussionThread
        fields = [
            'id', 'book_club', 'book_club_name', 'book', 'book_title',
            'title', 'description', 'chapter', 'is_active', 'is_pinned',
            'created_by', 'created_by_email', 'message_count',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['book_club', 'book', 'created_by', 'created_at', 'updated_at']
    
    def get_message_count(self, obj):
        """Get number of messages."""
        return obj.messages.count()


class DiscussionMessageSerializer(serializers.ModelSerializer):
    """Serializer for discussion messages."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = DiscussionMessage
        fields = [
            'id', 'thread', 'user', 'user_email', 'message',
            'is_edited', 'edited_at', 'created_at'
        ]
        read_only_fields = ['thread', 'user', 'created_at']


class ReadingSessionSerializer(serializers.ModelSerializer):
    """Serializer for reading sessions."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = ReadingSession
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title',
            'start_time', 'end_time', 'duration_minutes', 'pages_read',
            'words_per_minute', 'comprehension_score', 'is_audio_session',
            'playback_speed', 'created_at'
        ]
        read_only_fields = ['user', 'book', 'created_at']


class RecommendationSerializer(serializers.ModelSerializer):
    """Serializer for book recommendations."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    book_title = serializers.CharField(source='book.title', read_only=True)
    recommendation_type_display = serializers.CharField(source='get_recommendation_type_display', read_only=True)
    
    class Meta:
        model = Recommendation
        fields = [
            'id', 'user', 'user_email', 'book', 'book_title', 'reason',
            'score', 'recommendation_type', 'recommendation_type_display',
            'is_viewed', 'is_dismissed', 'created_at'
        ]
        read_only_fields = ['user', 'book', 'created_at']


class CreateBookNoteSerializer(serializers.Serializer):
    """Serializer for creating book notes."""
    page = serializers.IntegerField(min_value=1)
    note_text = serializers.CharField(max_length=1000)
    highlight_text = serializers.CharField(max_length=500, required=False)
    highlight_color = serializers.ChoiceField(
        choices=BookNote.HIGHLIGHT_COLORS,
        default='yellow'
    )
    note_type = serializers.ChoiceField(
        choices=BookNote.NOTE_TYPE_CHOICES,
        default='note'
    )
    start_position = serializers.IntegerField(min_value=0, default=0)
    end_position = serializers.IntegerField(min_value=0, default=0)
    is_public = serializers.BooleanField(default=False)


class CreateBookRatingSerializer(serializers.Serializer):
    """Serializer for creating book ratings."""
    rating = serializers.IntegerField(min_value=1, max_value=5)
    review = serializers.CharField(max_length=1000, required=False)


class CreateBookmarkSerializer(serializers.Serializer):
    """Serializer for creating bookmarks."""
    page = serializers.IntegerField(min_value=1)
    note = serializers.CharField(max_length=200, required=False)
    position = serializers.JSONField(default=dict, required=False)


class UpdateReadingProgressSerializer(serializers.Serializer):
    """Serializer for updating reading progress."""
    current_page = serializers.IntegerField(min_value=1)
    time_spent = serializers.IntegerField(min_value=0, required=False)
    font_size = serializers.ChoiceField(
        choices=ReadingProgress.FONT_SIZE_CHOICES,
        required=False
    )
    font_type = serializers.ChoiceField(
        choices=ReadingProgress.FONT_TYPE_CHOICES,
        required=False
    )
    background_color = serializers.ChoiceField(
        choices=ReadingProgress.BACKGROUND_COLOR_CHOICES,
        required=False
    )
    line_spacing = serializers.FloatField(min_value=1.0, max_value=3.0, required=False)
    last_position = serializers.JSONField(default=dict, required=False)


class BookSearchSerializer(serializers.Serializer):
    """Serializer for book search."""
    query = serializers.CharField(max_length=200)
    level = serializers.CharField(max_length=2, required=False)
    genre = serializers.CharField(max_length=50, required=False)
    author = serializers.CharField(max_length=100, required=False)
    min_rating = serializers.FloatField(min_value=1.0, max_value=5.0, required=False)
    max_price = serializers.IntegerField(required=False)
    is_free = serializers.BooleanField(required=False)
    has_audiobook = serializers.BooleanField(required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=50, default=20)


class ReadingStatsSerializer(serializers.Serializer):
    """Serializer for reading statistics."""
    total_books_read = serializers.IntegerField()
    total_pages_read = serializers.IntegerField()
    total_reading_time = serializers.IntegerField()
    current_streak_days = serializers.IntegerField()
    favorite_genre = serializers.CharField()
    favorite_author = serializers.CharField()
    average_reading_speed = serializers.FloatField()
    vocabulary_words_learned = serializers.IntegerField()
    current_level = serializers.CharField()
    monthly_goal_progress = serializers.FloatField()


class BookClubJoinSerializer(serializers.Serializer):
    """Serializer for joining book clubs."""
    club_id = serializers.IntegerField()


class CreateDiscussionSerializer(serializers.Serializer):
    """Serializer for creating discussion threads."""
    title = serializers.CharField(max_length=200)
    description = serializers.CharField(max_length=1000)
    chapter = serializers.IntegerField(min_value=1)
    is_pinned = serializers.BooleanField(default=False)


class DiscussionMessageCreateSerializer(serializers.Serializer):
    """Serializer for creating discussion messages."""
    message = serializers.CharField(max_length=2000)


class StartReadingSessionSerializer(serializers.Serializer):
    """Serializer for starting reading sessions."""
    book_id = serializers.IntegerField()
    is_audio_session = serializers.BooleanField(default=False)
    playback_speed = serializers.FloatField(min_value=0.5, max_value=2.0, default=1.0)


class EndReadingSessionSerializer(serializers.Serializer):
    """Serializer for ending reading sessions."""
    session_id = serializers.IntegerField()
    pages_read = serializers.IntegerField(min_value=0)
    comprehension_score = serializers.FloatField(min_value=0.0, max_value=10.0, required=False)


class ChallengeParticipationSerializer(serializers.Serializer):
    """Serializer for challenge participation."""
    challenge_id = serializers.IntegerField()


class UpdateChallengeProgressSerializer(serializers.Serializer):
    """Serializer for updating challenge progress."""
    books_completed = serializers.IntegerField(min_value=0)
    pages_read = serializers.IntegerField(min_value=0)
    minutes_read = serializers.IntegerField(min_value=0)


class RecommendationFeedbackSerializer(serializers.Serializer):
    """Serializer for recommendation feedback."""
    recommendation_id = serializers.IntegerField()
    is_viewed = serializers.BooleanField()
    is_dismissed = serializers.BooleanField()
    feedback = serializers.CharField(max_length=500, required=False)


class BookClubCreateSerializer(serializers.Serializer):
    """Serializer for creating book clubs."""
    name = serializers.CharField(max_length=100)
    description = serializers.CharField(max_length=1000)
    level = serializers.ChoiceField(choices=Book.LEVEL_CHOICES)
    max_members = serializers.IntegerField(min_value=2, max_value=100)
    is_public = serializers.BooleanField(default=False)
    meeting_day = serializers.ChoiceField(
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
    meeting_time = serializers.TimeField()


class BookClubUpdateSerializer(serializers.Serializer):
    """Serializer for updating book clubs."""
    current_book_id = serializers.IntegerField(required=False)
    current_chapter = serializers.IntegerField(min_value=1, required=False)
    is_active = serializers.BooleanField(required=False)


class VocabularyReviewSerializer(serializers.Serializer):
    """Serializer for reviewing vocabulary words."""
    word_id = serializers.IntegerField()
    mastery_level = serializers.FloatField(min_value=0.0, max_value=1.0)
    is_learned = serializers.BooleanField(default=False)
