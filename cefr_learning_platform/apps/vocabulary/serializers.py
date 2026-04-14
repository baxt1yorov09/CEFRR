"""
Serializers for vocabulary app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import VocabularyWord, UserVocabulary, VocabularySet, WordOfTheDay


class VocabularyWordSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary words."""
    difficulty_score = serializers.ReadOnlyField()
    
    class Meta:
        model = VocabularyWord
        fields = [
            'id', 'word', 'pronunciation', 'definition', 'example_sentence',
            'level', 'part_of_speech', 'synonyms', 'audio_url', 'image_url',
            'topic_tags', 'difficulty_score'
        ]


class UserVocabularySerializer(serializers.ModelSerializer):
    """Serializer for user vocabulary."""
    word = VocabularyWordSerializer(read_only=True)
    word_id = serializers.IntegerField(write_only=True)
    is_due_for_review = serializers.ReadOnlyField()
    
    class Meta:
        model = UserVocabulary
        fields = [
            'id', 'word', 'word_id', 'easiness_factor', 'interval_days',
            'repetitions', 'next_review', 'mastery_level', 'times_seen',
            'times_correct', 'source', 'personal_notes', 'is_favorite',
            'added_at', 'last_reviewed_at', 'is_due_for_review'
        ]
        read_only_fields = [
            'easiness_factor', 'interval_days', 'repetitions', 'next_review',
            'mastery_level', 'times_seen', 'times_correct', 'added_at',
            'last_reviewed_at'
        ]
    
    def get_is_due_for_review(self, obj):
        return obj.next_review <= timezone.now()
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class VocabularySetSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary sets."""
    word_count = serializers.SerializerMethodField()
    
    class Meta:
        model = VocabularySet
        fields = [
            'id', 'name', 'description', 'set_type', 'target_level',
            'is_premium', 'coin_price', 'is_published', 'word_count',
            'created_at'
        ]
    
    def get_word_count(self, obj):
        return obj.words.count()


class VocabularySetDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for vocabulary sets."""
    words = VocabularyWordSerializer(many=True, read_only=True)
    
    class Meta:
        model = VocabularySet
        fields = [
            'id', 'name', 'description', 'set_type', 'target_level',
            'is_premium', 'coin_price', 'is_published', 'words', 'created_at'
        ]


class WordOfTheDaySerializer(serializers.ModelSerializer):
    """Serializer for word of the day."""
    word = VocabularyWordSerializer(read_only=True)
    
    class Meta:
        model = WordOfTheDay
        fields = ['id', 'date', 'word', 'explanation', 'fun_fact']


class VocabularyReviewSerializer(serializers.Serializer):
    """Serializer for vocabulary review."""
    user_vocabulary_id = serializers.IntegerField()
    quality = serializers.IntegerField(min_value=0, max_value=5)
    
    def validate_user_vocabulary_id(self, value):
        user = self.context['request'].user
        try:
            user_vocab = UserVocabulary.objects.get(id=value, user=user)
        except UserVocabulary.DoesNotExist:
            raise serializers.ValidationError("User vocabulary not found")
        return value


class VocabularyStatsSerializer(serializers.Serializer):
    """Serializer for vocabulary statistics."""
    total_words = serializers.IntegerField()
    mastered_words = serializers.IntegerField()
    words_to_review = serializers.IntegerField()
    words_learned_today = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    average_mastery = serializers.FloatField()
