"""
Serializers for listening practice module.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Podcast, PodcastRating, ListeningSession, DictationExercise, DictationAttempt,
    AccentTraining, AccentQuiz, ListeningComprehension, ComprehensionQuestion,
    ComprehensionAttempt, VocabularyFromListening, ListeningProgress
)
from django.contrib.auth import get_user_model

User = get_user_model()


class PodcastSerializer(serializers.ModelSerializer):
    """Serializer for podcasts."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    topic_display = serializers.CharField(source='get_topic_display', read_only=True)
    accent_display = serializers.CharField(source='get_accent_display', read_only=True)
    duration_display = serializers.CharField(source='get_duration_display', read_only=True)
    average_rating = serializers.FloatField(read_only=True)
    rating_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Podcast
        fields = [
            'id', 'title', 'description', 'host', 'audio_file', 'transcript',
            'cover_image', 'level', 'level_display', 'topic', 'topic_display',
            'duration_seconds', 'duration_display', 'episode_number', 'season_number',
            'accent', 'accent_display', 'play_count', 'download_count',
            'average_rating', 'rating_count', 'is_active', 'is_featured',
            'has_transcript', 'created_at', 'updated_at'
        ]


class PodcastListSerializer(serializers.ModelSerializer):
    """Simplified podcast serializer for lists."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    topic_display = serializers.CharField(source='get_topic_display', read_only=True)
    duration_display = serializers.CharField(source='get_duration_display', read_only=True)
    average_rating = serializers.FloatField(read_only=True)
    
    class Meta:
        model = Podcast
        fields = [
            'id', 'title', 'host', 'cover_image', 'level', 'level_display',
            'topic', 'topic_display', 'duration_seconds', 'duration_display',
            'episode_number', 'season_number', 'accent', 'average_rating',
            'is_featured', 'has_transcript'
        ]


class PodcastRatingSerializer(serializers.ModelSerializer):
    """Serializer for podcast ratings."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    podcast_title = serializers.CharField(source='podcast.title', read_only=True)
    
    class Meta:
        model = PodcastRating
        fields = [
            'id', 'user', 'user_email', 'podcast', 'podcast_title',
            'rating', 'review', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'podcast', 'created_at', 'updated_at']


class ListeningSessionSerializer(serializers.ModelSerializer):
    """Serializer for listening sessions."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    podcast_title = serializers.CharField(source='podcast.title', read_only=True)
    completion_percentage_display = serializers.SerializerMethodField()
    
    class Meta:
        model = ListeningSession
        fields = [
            'id', 'user', 'user_email', 'podcast', 'podcast_title',
            'start_time', 'end_time', 'duration_seconds', 'completion_percentage',
            'completion_percentage_display', 'playback_speed', 'volume_level',
            'last_position', 'is_completed', 'created_at'
        ]
        read_only_fields = ['user', 'podcast', 'start_time', 'created_at']
    
    def get_completion_percentage_display(self, obj):
        """Get formatted completion percentage."""
        return f"{obj.completion_percentage:.1f}%"


class DictationExerciseSerializer(serializers.ModelSerializer):
    """Serializer for dictation exercises."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    difficulty_display = serializers.CharField(source='get_difficulty_display', read_only=True)
    
    class Meta:
        model = DictationExercise
        fields = [
            'id', 'title', 'description', 'audio_file', 'correct_text',
            'level', 'level_display', 'difficulty', 'difficulty_display',
            'max_replays', 'time_limit_seconds', 'word_count',
            'average_score', 'attempts_count', 'is_active',
            'created_at', 'updated_at'
        ]


class DictationAttemptSerializer(serializers.ModelSerializer):
    """Serializer for dictation attempts."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    exercise_title = serializers.CharField(source='exercise.title', read_only=True)
    accuracy_display = serializers.SerializerMethodField()
    
    class Meta:
        model = DictationAttempt
        fields = [
            'id', 'user', 'user_email', 'exercise', 'exercise_title',
            'user_text', 'accuracy_score', 'word_accuracy', 'accuracy_display',
            'spelling_errors', 'time_taken_seconds', 'replays_used',
            'is_correct', 'feedback', 'created_at'
        ]
        read_only_fields = ['user', 'exercise', 'created_at']
    
    def get_accuracy_display(self, obj):
        """Get formatted accuracy."""
        return f"{obj.accuracy_score:.1f}%"


class AccentTrainingSerializer(serializers.ModelSerializer):
    """Serializer for accent training."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = AccentTraining
        fields = [
            'id', 'title', 'description', 'sentence', 'audio_files',
            'level', 'level_display', 'category', 'category_display',
            'usage_count', 'is_active', 'created_at', 'updated_at'
        ]


class AccentQuizSerializer(serializers.ModelSerializer):
    """Serializer for accent quizzes."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    training_title = serializers.CharField(source='training.title', read_only=True)
    played_accent_display = serializers.CharField(source='get_played_accent_display', read_only=True)
    user_guess_display = serializers.CharField(source='get_user_guess_display', read_only=True)
    
    class Meta:
        model = AccentQuiz
        fields = [
            'id', 'user', 'user_email', 'training', 'training_title',
            'played_accent', 'played_accent_display', 'user_guess',
            'user_guess_display', 'is_correct', 'created_at'
        ]
        read_only_fields = ['user', 'training', 'created_at']


class ListeningComprehensionSerializer(serializers.ModelSerializer):
    """Serializer for listening comprehension."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    test_type_display = serializers.CharField(source='get_test_type_display', read_only=True)
    duration_display = serializers.SerializerMethodField()
    
    class Meta:
        model = ListeningComprehension
        fields = [
            'id', 'title', 'description', 'audio_file', 'transcript',
            'level', 'level_display', 'test_type', 'test_type_display',
            'duration_seconds', 'duration_display', 'max_plays',
            'time_limit_minutes', 'question_count', 'average_score',
            'attempts_count', 'is_active', 'created_at', 'updated_at'
        ]
    
    def get_duration_display(self, obj):
        """Get formatted duration."""
        if obj.duration_seconds:
            minutes = obj.duration_seconds // 60
            seconds = obj.duration_seconds % 60
            return f"{minutes}:{seconds:02d}"
        return "N/A"


class ComprehensionQuestionSerializer(serializers.ModelSerializer):
    """Serializer for comprehension questions."""
    question_type_display = serializers.CharField(source='get_question_type_display', read_only=True)
    
    class Meta:
        model = ComprehensionQuestion
        fields = [
            'id', 'test', 'question_text', 'question_type', 'question_type_display',
            'options', 'correct_answer', 'question_number', 'points'
        ]
        read_only_fields = ['test']


class ComprehensionAttemptSerializer(serializers.ModelSerializer):
    """Serializer for comprehension attempts."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    test_title = serializers.CharField(source='test.title', read_only=True)
    score_display = serializers.SerializerMethodField()
    
    class Meta:
        model = ComprehensionAttempt
        fields = [
            'id', 'user', 'user_email', 'test', 'test_title',
            'score', 'max_score', 'score_display', 'percentage',
            'time_taken_minutes', 'questions_answered', 'correct_answers',
            'answers', 'feedback', 'started_at', 'completed_at',
            'created_at'
        ]
        read_only_fields = ['user', 'test', 'started_at', 'created_at']
    
    def get_score_display(self, obj):
        """Get formatted score."""
        return f"{obj.score}/{obj.max_score}"


class VocabularyFromListeningSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary from listening."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    source_type_display = serializers.CharField(source='get_source_type_display', read_only=True)
    
    class Meta:
        model = VocabularyFromListening
        fields = [
            'id', 'user', 'user_email', 'source_type', 'source_type_display',
            'source_id', 'word', 'definition', 'pronunciation',
            'example_sentence', 'timestamp_seconds', 'context',
            'mastery_level', 'review_count', 'last_reviewed', 'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class ListeningProgressSerializer(serializers.ModelSerializer):
    """Serializer for listening progress."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    current_level_display = serializers.CharField(source='get_current_level_display', read_only=True)
    
    class Meta:
        model = ListeningProgress
        fields = [
            'id', 'user', 'user_email', 'total_listening_time',
            'podcasts_completed', 'dictation_attempts', 'comprehension_tests',
            'average_dictation_score', 'average_comprehension_score',
            'accent_identification_accuracy', 'current_streak_days',
            'longest_streak_days', 'last_practice_date', 'current_level',
            'current_level_display', 'level_progress', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class CreatePodcastRatingSerializer(serializers.Serializer):
    """Serializer for creating podcast ratings."""
    rating = serializers.IntegerField(min_value=1, max_value=5)
    review = serializers.CharField(max_length=1000, required=False)


class StartListeningSessionSerializer(serializers.Serializer):
    """Serializer for starting listening sessions."""
    podcast_id = serializers.IntegerField()
    playback_speed = serializers.FloatField(min_value=0.5, max_value=2.0, default=1.0)
    volume_level = serializers.FloatField(min_value=0.0, max_value=1.0, default=1.0)


class UpdateListeningSessionSerializer(serializers.Serializer):
    """Serializer for updating listening sessions."""
    last_position = serializers.FloatField(min_value=0.0)
    is_completed = serializers.BooleanField(required=False)


class DictationAttemptCreateSerializer(serializers.Serializer):
    """Serializer for creating dictation attempts."""
    exercise_id = serializers.IntegerField()
    user_text = serializers.CharField(max_length=1000)
    time_taken_seconds = serializers.IntegerField(min_value=0)
    replays_used = serializers.IntegerField(min_value=0, default=0)


class AccentQuizCreateSerializer(serializers.Serializer):
    """Serializer for creating accent quizzes."""
    training_id = serializers.IntegerField()
    played_accent = serializers.CharField(max_length=20)
    user_guess = serializers.CharField(max_length=20)


class ComprehensionAttemptCreateSerializer(serializers.Serializer):
    """Serializer for creating comprehension attempts."""
    test_id = serializers.IntegerField()
    answers = serializers.JSONField()
    time_taken_minutes = serializers.IntegerField(min_value=0)


class ComprehensionAttemptUpdateSerializer(serializers.Serializer):
    """Serializer for updating comprehension attempts."""
    answers = serializers.JSONField()


class VocabularyReviewSerializer(serializers.Serializer):
    """Serializer for reviewing vocabulary."""
    vocabulary_id = serializers.IntegerField()
    mastery_level = serializers.FloatField(min_value=0.0, max_value=1.0)
    is_learned = serializers.BooleanField(default=False)


class PodcastSearchSerializer(serializers.Serializer):
    """Serializer for podcast search."""
    query = serializers.CharField(max_length=200, required=False)
    level = serializers.CharField(max_length=2, required=False)
    topic = serializers.CharField(max_length=50, required=False)
    accent = serializers.CharField(max_length=20, required=False)
    min_rating = serializers.FloatField(min_value=1.0, max_value=5.0, required=False)
    has_transcript = serializers.BooleanField(required=False)
    is_featured = serializers.BooleanField(required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=50, default=20)


class ListeningStatsSerializer(serializers.Serializer):
    """Serializer for listening statistics."""
    total_listening_time = serializers.IntegerField()
    podcasts_completed = serializers.IntegerField()
    average_session_duration = serializers.FloatField()
    current_streak_days = serializers.IntegerField()
    favorite_accent = serializers.CharField()
    favorite_topic = serializers.CharField()
    average_dictation_score = serializers.FloatField()
    average_comprehension_score = serializers.FloatField()
    vocabulary_words_learned = serializers.IntegerField()
    current_level = serializers.CharField()
    level_progress = serializers.FloatField()


class ListeningRecommendationSerializer(serializers.Serializer):
    """Serializer for listening recommendations."""
    podcasts = PodcastListSerializer(many=True)
    dictation_exercises = DictationExerciseSerializer(many=True)
    comprehension_tests = ListeningComprehensionSerializer(many=True)
    accent_training = AccentTrainingSerializer(many=True)
    personalized = serializers.BooleanField()
    based_on_level = serializers.BooleanField()
    based_on_interests = serializers.BooleanField()


class ListeningChallengeSerializer(serializers.Serializer):
    """Serializer for listening challenges."""
    challenge_type = serializers.CharField()
    description = serializers.CharField()
    target_minutes = serializers.IntegerField()
    target_podcasts = serializers.IntegerField()
    target_score = serializers.FloatField()
    reward_coins = serializers.IntegerField()
    progress_percentage = serializers.FloatField()


class ListeningSessionAnalyticsSerializer(serializers.Serializer):
    """Serializer for listening session analytics."""
    session_count = serializers.IntegerField()
    total_time = serializers.IntegerField()
    average_duration = serializers.FloatField()
    completion_rate = serializers.FloatField()
    preferred_speed = serializers.FloatField()
    most_listened_time = serializers.CharField()
    improvement_rate = serializers.FloatField()


class VocabularyProgressSerializer(serializers.Serializer):
    """Serializer for vocabulary progress."""
    total_words = serializers.IntegerField()
    mastered_words = serializers.IntegerField()
    in_progress_words = serializers.IntegerField()
    new_words = serializers.IntegerField()
    mastery_distribution = serializers.JSONField()
    recent_words = VocabularyFromListeningSerializer(many=True)


class AccentTrainingProgressSerializer(serializers.Serializer):
    """Serializer for accent training progress."""
    total_quizzes = serializers.IntegerField()
    correct_identifications = serializers.IntegerField()
    accuracy_percentage = serializers.FloatField()
    strongest_accent = serializers.CharField()
    weakest_accent = serializers.CharField()
    improvement_trend = serializers.FloatField()


class ListeningGoalSerializer(serializers.Serializer):
    """Serializer for listening goals."""
    daily_goal_minutes = serializers.IntegerField()
    weekly_goal_minutes = serializers.IntegerField()
    monthly_goal_minutes = serializers.IntegerField()
    current_progress = serializers.FloatField()
    goal_completion_percentage = serializers.FloatField()
    streak_days = serializers.IntegerField()
    next_milestone = serializers.CharField()


class ListeningFeedbackSerializer(serializers.Serializer):
    """Serializer for listening feedback."""
    session_id = serializers.IntegerField()
    difficulty_rating = serializers.IntegerField(min_value=1, max_value=5)
    clarity_rating = serializers.IntegerField(min_value=1, max_value=5)
    content_rating = serializers.IntegerField(min_value=1, max_value=5)
    feedback_text = serializers.CharField(max_length=1000, required=False)
    suggestions = serializers.ListField(child=serializers.CharField(), required=False)


class ListeningBookmarkSerializer(serializers.Serializer):
    """Serializer for listening bookmarks."""
    podcast_id = serializers.IntegerField()
    timestamp_seconds = serializers.FloatField()
    note = serializers.CharField(max_length=500, required=False)
    is_public = serializers.BooleanField(default=False)


class ListeningNoteSerializer(serializers.Serializer):
    """Serializer for listening notes."""
    podcast_id = serializers.IntegerField()
    timestamp_seconds = serializers.FloatField()
    note_text = serializers.CharField(max_length=1000)
    note_type = serializers.CharField(max_length=20)
    is_public = serializers.BooleanField(default=False)
