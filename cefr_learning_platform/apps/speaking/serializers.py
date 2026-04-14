"""
Serializers for speaking app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    SpeakingTopic, SpeakingSession, SpeakingMessage, PronunciationAssessment,
    SpeakingGoal, SpeakingProgress, SpeakingChallenge, UserChallengeParticipation
)


class SpeakingTopicSerializer(serializers.ModelSerializer):
    """Serializer for speaking topics."""
    class Meta:
        model = SpeakingTopic
        fields = [
            'id', 'title', 'description', 'level', 'topic_type', 'prompt',
            'estimated_duration', 'difficulty_score', 'image_url', 'audio_example',
            'usage_count', 'average_rating'
        ]


class SpeakingMessageSerializer(serializers.ModelSerializer):
    """Serializer for speaking messages."""
    class Meta:
        model = SpeakingMessage
        fields = [
            'id', 'message_type', 'text', 'audio_url', 'transcription',
            'sentiment_analysis', 'grammar_errors', 'vocabulary_used',
            'pronunciation_feedback', 'timestamp', 'processing_time_ms'
        ]
        read_only_fields = [
            'sentiment_analysis', 'grammar_errors', 'vocabulary_used',
            'pronunciation_feedback', 'processing_time_ms'
        ]


class SpeakingSessionSerializer(serializers.ModelSerializer):
    """Serializer for speaking sessions."""
    topic = SpeakingTopicSerializer(read_only=True)
    messages = SpeakingMessageSerializer(many=True, read_only=True)
    duration_formatted = serializers.SerializerMethodField()
    
    class Meta:
        model = SpeakingSession
        fields = [
            'id', 'session_id', 'title', 'topic', 'started_at', 'ended_at',
            'duration_seconds', 'duration_formatted', 'overall_score',
            'fluency_score', 'pronunciation_score', 'grammar_score',
            'vocabulary_score', 'ai_feedback', 'strengths', 'improvements',
            'is_completed', 'is_rated', 'user_rating', 'messages'
        ]
        read_only_fields = [
            'session_id', 'started_at', 'ended_at', 'duration_seconds',
            'overall_score', 'fluency_score', 'pronunciation_score',
            'grammar_score', 'vocabulary_score', 'ai_feedback', 'strengths',
            'improvements'
        ]
    
    def get_duration_formatted(self, obj):
        """Format duration as MM:SS."""
        if obj.duration_seconds:
            minutes = obj.duration_seconds // 60
            seconds = obj.duration_seconds % 60
            return f"{minutes:02d}:{seconds:02d}"
        return "00:00"


class SpeakingSessionCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating speaking sessions."""
    topic_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = SpeakingSession
        fields = ['topic_id', 'title']
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        topic_id = validated_data.pop('topic_id')
        
        try:
            topic = SpeakingTopic.objects.get(id=topic_id)
        except SpeakingTopic.DoesNotExist:
            raise serializers.ValidationError("Topic not found")
        
        validated_data['topic'] = topic
        return super().create(validated_data)


class PronunciationAssessmentSerializer(serializers.ModelSerializer):
    """Serializer for pronunciation assessments."""
    class Meta:
        model = PronunciationAssessment
        fields = [
            'id', 'overall_score', 'accuracy_score', 'fluency_score',
            'completeness_score', 'phoneme_scores', 'word_scores',
            'mispronunciations', 'audio_duration_ms', 'speech_rate_wpm',
            'pause_ratio', 'practice_words', 'practice_sounds', 'tips',
            'created_at'
        ]
        read_only_fields = [
            'phoneme_scores', 'word_scores', 'mispronunciations',
            'audio_duration_ms', 'speech_rate_wpm', 'pause_ratio',
            'practice_words', 'practice_sounds', 'tips'
        ]


class SpeakingGoalSerializer(serializers.ModelSerializer):
    """Serializer for speaking goals."""
    class Meta:
        model = SpeakingGoal
        fields = [
            'id', 'goal_type', 'target_value', 'target_date',
            'current_progress', 'is_completed', 'completed_at',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'current_progress', 'is_completed', 'completed_at',
            'created_at', 'updated_at'
        ]
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class SpeakingProgressSerializer(serializers.ModelSerializer):
    """Serializer for speaking progress."""
    class Meta:
        model = SpeakingProgress
        fields = [
            'id', 'date', 'total_sessions', 'total_minutes', 'average_score',
            'average_fluency', 'average_pronunciation', 'unique_words_used',
            'average_sentence_length', 'confidence_level', 'improvement_rate',
            'created_at', 'updated_at'
        ]


class SpeakingChallengeSerializer(serializers.ModelSerializer):
    """Serializer for speaking challenges."""
    is_participating = serializers.SerializerMethodField()
    
    class Meta:
        model = SpeakingChallenge
        fields = [
            'id', 'title', 'description', 'challenge_type', 'min_level',
            'max_level', 'requirements', 'rules', 'coin_reward', 'xp_reward',
            'badge_reward', 'start_date', 'end_date', 'is_active',
            'max_participants', 'is_participating', 'created_at'
        ]
    
    def get_is_participating(self, obj):
        """Check if user is participating in this challenge."""
        if 'request' in self.context:
            user = self.context['request'].user
            return UserChallengeParticipation.objects.filter(
                user=user, challenge=obj
            ).exists()
        return False


class UserChallengeParticipationSerializer(serializers.ModelSerializer):
    """Serializer for user challenge participation."""
    challenge = SpeakingChallengeSerializer(read_only=True)
    
    class Meta:
        model = UserChallengeParticipation
        fields = [
            'id', 'challenge', 'progress_data', 'score', 'rank',
            'is_completed', 'completed_at', 'coins_earned', 'xp_earned',
            'badge_earned', 'joined_at'
        ]
        read_only_fields = [
            'score', 'rank', 'coins_earned', 'xp_earned', 'badge_earned'
        ]


class SpeakingStatsSerializer(serializers.Serializer):
    """Serializer for speaking statistics."""
    total_sessions = serializers.IntegerField()
    total_minutes = serializers.IntegerField()
    average_score = serializers.FloatField()
    average_fluency = serializers.FloatField()
    average_pronunciation = serializers.FloatField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    words_spoken = serializers.IntegerField()
    unique_topics = serializers.IntegerField()
    improvement_rate = serializers.FloatField()


class AIConversationRequestSerializer(serializers.Serializer):
    """Serializer for AI conversation requests."""
    session_id = serializers.UUIDField()
    message = serializers.CharField()
    audio_data = serializers.CharField(required=False, allow_blank=True)
    
    def validate_session_id(self, value):
        """Validate session exists and belongs to user."""
        user = self.context['request'].user
        try:
            session = SpeakingSession.objects.get(session_id=value, user=user)
            if session.is_completed:
                raise serializers.ValidationError("Session is already completed")
            return value
        except SpeakingSession.DoesNotExist:
            raise serializers.ValidationError("Session not found")


class AIConversationResponseSerializer(serializers.Serializer):
    """Serializer for AI conversation responses."""
    message = serializers.CharField()
    audio_url = serializers.CharField(allow_blank=True)
    pronunciation_assessment = PronunciationAssessmentSerializer(required=False)
    suggestions = serializers.ListField(child=serializers.CharField(), required=False)
    next_questions = serializers.ListField(child=serializers.CharField(), required=False)
