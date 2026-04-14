"""
Serializers for AI chatbot and conversation practice.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Conversation, ChatMessage, GrammarCorrection, VocabularyLearned,
    ChatAchievement, UserChatStats, VoiceRecording, ConversationTopic,
    SituationRoleplay
)
from django.contrib.auth import get_user_model

User = get_user_model()


class ConversationSerializer(serializers.ModelSerializer):
    """Serializer for conversations."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    personality_display = serializers.CharField(source='get_personality_display', read_only=True)
    mode_display = serializers.CharField(source='get_mode_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    duration_minutes = serializers.IntegerField(read_only=True)
    message_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Conversation
        fields = [
            'id', 'user', 'user_email', 'personality', 'personality_display',
            'mode', 'mode_display', 'topic', 'situation', 'status', 'status_display',
            'title', 'message_count', 'duration_minutes', 'words_learned',
            'corrections_received', 'started_at', 'last_message_at', 'ended_at'
        ]
        read_only_fields = ['user', 'started_at', 'last_message_at', 'ended_at']


class ChatMessageSerializer(serializers.ModelSerializer):
    """Serializer for chat messages."""
    message_type_display = serializers.CharField(source='get_message_type_display', read_only=True)
    corrections_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ChatMessage
        fields = [
            'id', 'conversation', 'text', 'message_type', 'message_type_display',
            'is_user', 'audio_file', 'transcription', 'duration_seconds',
            'original_text', 'corrections', 'has_errors', 'sentiment_score',
            'complexity_score', 'grammar_score', 'metadata', 'corrections_count',
            'created_at'
        ]
        read_only_fields = ['conversation', 'created_at']
    
    def get_corrections_count(self, obj):
        """Get number of corrections."""
        return obj.grammar_corrections.count()


class GrammarCorrectionSerializer(serializers.ModelSerializer):
    """Serializer for grammar corrections."""
    error_type_display = serializers.CharField(source='get_error_type_display', read_only=True)
    severity_display = serializers.CharField(source='get_severity_display', read_only=True)
    
    class Meta:
        model = GrammarCorrection
        fields = [
            'id', 'message', 'error_type', 'error_type_display', 'severity',
            'severity_display', 'original_text', 'corrected_text', 'explanation',
            'start_position', 'end_position', 'is_learned', 'review_count',
            'last_reviewed', 'created_at'
        ]
        read_only_fields = ['message', 'created_at']


class VocabularyLearnedSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary learned."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    difficulty_display = serializers.CharField(source='get_difficulty_display', read_only=True)
    
    class Meta:
        model = VocabularyLearned
        fields = [
            'id', 'user', 'user_email', 'conversation', 'word', 'definition',
            'pronunciation', 'example_sentence', 'context', 'difficulty',
            'difficulty_display', 'mastery_score', 'review_count', 'last_reviewed',
            'created_at'
        ]
        read_only_fields = ['user', 'conversation', 'created_at']


class ChatAchievementSerializer(serializers.ModelSerializer):
    """Serializer for chat achievements."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    achievement_type_display = serializers.CharField(source='get_achievement_type_display', read_only=True)
    progress_percentage = serializers.SerializerMethodField()
    
    class Meta:
        model = ChatAchievement
        fields = [
            'id', 'user', 'user_email', 'name', 'description', 'achievement_type',
            'achievement_type_display', 'icon', 'current_value', 'target_value',
            'progress_percentage', 'is_unlocked', 'badge_color', 'points_awarded',
            'unlocked_at', 'created_at'
        ]
        read_only_fields = ['user', 'unlocked_at', 'created_at']
    
    def get_progress_percentage(self, obj):
        """Calculate progress percentage."""
        if obj.target_value > 0:
            return min(100, (obj.current_value / obj.target_value) * 100)
        return 0


class UserChatStatsSerializer(serializers.ModelSerializer):
    """Serializer for user chat statistics."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = UserChatStats
        fields = [
            'id', 'user', 'user_email', 'total_messages', 'total_voice_messages',
            'total_conversations', 'total_chat_time_minutes', 'average_session_minutes',
            'total_corrections', 'words_learned', 'grammar_accuracy',
            'current_streak_days', 'longest_streak_days', 'last_chat_date',
            'total_achievements', 'total_points', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class VoiceRecordingSerializer(serializers.ModelSerializer):
    """Serializer for voice recordings."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    processing_status_display = serializers.CharField(source='get_processing_status_display', read_only=True)
    
    class Meta:
        model = VoiceRecording
        fields = [
            'id', 'user', 'user_email', 'message', 'audio_file', 'duration_seconds',
            'file_size_bytes', 'transcription', 'pronunciation_score',
            'fluency_score', 'confidence_score', 'words_per_minute', 'pause_count',
            'filler_words_count', 'processing_status', 'processing_status_display',
            'created_at', 'processed_at'
        ]
        read_only_fields = ['user', 'message', 'created_at', 'processed_at']


class ConversationTopicSerializer(serializers.ModelSerializer):
    """Serializer for conversation topics."""
    min_level_display = serializers.CharField(source='get_min_level_display', read_only=True)
    max_level_display = serializers.CharField(source='get_max_level_display', read_only=True)
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = ConversationTopic
        fields = [
            'id', 'name', 'category', 'category_display', 'description',
            'min_level', 'min_level_display', 'max_level', 'max_level_display',
            'starter_questions', 'vocabulary_suggestions', 'cultural_notes',
            'usage_count', 'average_rating', 'is_active', 'is_featured',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class SituationRoleplaySerializer(serializers.ModelSerializer):
    """Serializer for situation roleplays."""
    scenario_type_display = serializers.CharField(source='get_scenario_type_display', read_only=True)
    difficulty_display = serializers.CharField(source='get_difficulty_display', read_only=True)
    
    class Meta:
        model = SituationRoleplay
        fields = [
            'id', 'name', 'description', 'scenario_type', 'scenario_type_display',
            'difficulty', 'difficulty_display', 'user_role', 'ai_role', 'context',
            'objectives', 'starter_dialogue', 'key_phrases', 'usage_count',
            'completion_rate', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class CreateConversationSerializer(serializers.Serializer):
    """Serializer for creating new conversations."""
    personality = serializers.ChoiceField(choices=Conversation.PERSONALITY_CHOICES, default='alex')
    mode = serializers.ChoiceField(choices=Conversation.MODE_CHOICES, default='free')
    topic = serializers.CharField(max_length=100, required=False)
    situation = serializers.CharField(max_length=100, required=False)
    title = serializers.CharField(max_length=200, required=False)
    
    def validate(self, attrs):
        """Validate conversation creation data."""
        mode = attrs.get('mode')
        
        if mode == 'topic' and not attrs.get('topic'):
            raise serializers.ValidationError("Topic is required for topic-based conversations")
        
        if mode == 'situation' and not attrs.get('situation'):
            raise serializers.ValidationError("Situation is required for situation practice")
        
        return attrs


class SendMessageSerializer(serializers.Serializer):
    """Serializer for sending chat messages."""
    message = serializers.CharField(max_length=2000)
    message_type = serializers.ChoiceField(
        choices=ChatMessage.MESSAGE_TYPES,
        default='text'
    )
    audio_file = serializers.FileField(required=False)
    
    def validate(self, attrs):
        """Validate message data."""
        message_type = attrs.get('message_type')
        
        if message_type == 'voice' and not attrs.get('audio_file'):
            raise serializers.ValidationError("Audio file is required for voice messages")
        
        return attrs


class VoiceRecordingUploadSerializer(serializers.Serializer):
    """Serializer for uploading voice recordings."""
    audio_file = serializers.FileField()
    
    def validate_audio_file(self, value):
        """Validate audio file."""
        allowed_types = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/ogg', 'audio/m4a']
        if value.content_type not in allowed_types:
            raise serializers.ValidationError(
                f"Unsupported file type: {value.content_type}. "
                f"Allowed types: {', '.join(allowed_types)}"
            )
        
        if value.size > 50 * 1024 * 1024:  # 50MB limit
            raise serializers.ValidationError("File size too large. Maximum 50MB allowed")
        
        return value


class ChatStatsSerializer(serializers.Serializer):
    """Serializer for chat statistics."""
    today_messages = serializers.IntegerField()
    today_voice_messages = serializers.IntegerField()
    today_conversations = serializers.IntegerField()
    today_chat_time = serializers.IntegerField()
    today_corrections = serializers.IntegerField()
    today_words_learned = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    total_achievements = serializers.IntegerField()
    recent_accuracy = serializers.FloatField()


class ConversationHistorySerializer(serializers.Serializer):
    """Serializer for conversation history."""
    conversations = ConversationSerializer(many=True)
    total_count = serializers.IntegerField()
    page = serializers.IntegerField()
    page_size = serializers.IntegerField()
    total_pages = serializers.IntegerField()


class GrammarCorrectionReviewSerializer(serializers.Serializer):
    """Serializer for reviewing grammar corrections."""
    correction_id = serializers.IntegerField()
    is_correct = serializers.BooleanField()
    feedback = serializers.CharField(max_length=500, required=False)


class VocabularyReviewSerializer(serializers.Serializer):
    """Serializer for reviewing vocabulary."""
    vocabulary_id = serializers.IntegerField()
    mastery_score = serializers.FloatField(min_value=0.0, max_value=1.0)
    is_learned = serializers.BooleanField()


class ChatPreferencesSerializer(serializers.Serializer):
    """Serializer for user chat preferences."""
    default_personality = serializers.ChoiceField(choices=Conversation.PERSONALITY_CHOICES)
    correction_settings = serializers.DictField()
    voice_settings = serializers.DictField()
    notification_settings = serializers.DictField()
    
    def validate_correction_settings(self, value):
        """Validate correction settings."""
        required_fields = ['strictness', 'when_to_correct', 'frequency']
        for field in required_fields:
            if field not in value:
                raise serializers.ValidationError(f"Missing required field: {field}")
        
        return value


class TopicSuggestionSerializer(serializers.Serializer):
    """Serializer for topic suggestions."""
    topics = ConversationTopicSerializer(many=True)
    personalized = serializers.BooleanField()
    based_on_level = serializers.BooleanField()
    based_on_interests = serializers.BooleanField()


class SituationSuggestionSerializer(serializers.Serializer):
    """Serializer for situation suggestions."""
    situations = SituationRoleplaySerializer(many=True)
    difficulty_level = serializers.CharField(max_length=20)
    recommended_for_level = serializers.BooleanField()


class AchievementProgressSerializer(serializers.Serializer):
    """Serializer for achievement progress updates."""
    achievement_id = serializers.IntegerField()
    increment = serializers.IntegerField(min_value=1)


class ConversationAnalyticsSerializer(serializers.Serializer):
    """Serializer for conversation analytics."""
    total_conversations = serializers.IntegerField()
    average_duration = serializers.FloatField()
    most_used_personality = serializers.CharField()
    most_discussed_topics = serializers.ListField(child=serializers.CharField())
    improvement_rate = serializers.FloatField()
    vocabulary_growth = serializers.IntegerField()
    accuracy_improvement = serializers.FloatField()


class VoiceAnalysisResultSerializer(serializers.Serializer):
    """Serializer for voice analysis results."""
    transcription = serializers.CharField()
    pronunciation_score = serializers.FloatField()
    fluency_score = serializers.FloatField()
    confidence_score = serializers.FloatField()
    words_per_minute = serializers.FloatField()
    pause_count = serializers.IntegerField()
    filler_words_count = serializers.IntegerField()
    suggestions = serializers.ListField(child=serializers.CharField())


class BatchMessageSerializer(serializers.Serializer):
    """Serializer for batch message processing."""
    messages = serializers.ListField(child=serializers.CharField(max_length=2000))
    conversation_id = serializers.IntegerField()
    
    def validate_messages(self, value):
        """Validate messages list."""
        if not value:
            raise serializers.ValidationError("Messages list cannot be empty")
        
        if len(value) > 100:
            raise serializers.ValidationError("Maximum 100 messages per batch")
        
        return value


class ExportConversationSerializer(serializers.Serializer):
    """Serializer for exporting conversation data."""
    conversation_id = serializers.IntegerField()
    format = serializers.ChoiceField(choices=['json', 'csv', 'txt'])
    include_metadata = serializers.BooleanField(default=True)
    include_corrections = serializers.BooleanField(default=True)
    include_vocabulary = serializers.BooleanField(default=True)
