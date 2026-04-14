"""
Serializers for translation and language learning tools.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Translation, Phrasebook, Phrase, TranslationHistory, LanguagePair, 
    TranslationCache, GrammarNote, ContextExample, UserVocabulary, Idiom,
    ConversationPractice, VoiceRecording, TranslationRequest
)
from django.contrib.auth import get_user_model

User = get_user_model()


class TranslationSerializer(serializers.ModelSerializer):
    """Serializer for translations."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    source_language_display = serializers.CharField(source='get_source_language_display', read_only=True)
    target_language_display = serializers.CharField(source='get_target_language_display', read_only=True)
    
    class Meta:
        model = Translation
        fields = [
            'id', 'user', 'user_email', 'source_text', 'source_language',
            'source_language_display', 'target_text', 'target_language',
            'target_language_display', 'is_saved', 'is_favorite', 'category',
            'context', 'confidence_score', 'alternative_translations',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class TranslationCreateSerializer(serializers.Serializer):
    """Serializer for creating translations."""
    source_text = serializers.CharField(max_length=10000)
    source_language = serializers.ChoiceField(choices=Translation.LANGUAGE_CHOICES, default='uz')
    target_language = serializers.ChoiceField(choices=Translation.LANGUAGE_CHOICES, default='en')
    category = serializers.CharField(max_length=100, required=False)
    context = serializers.CharField(max_length=500, required=False)
    
    def validate(self, attrs):
        """Validate translation data."""
        if attrs['source_language'] == attrs['target_language']:
            raise serializers.ValidationError(
                "Source and target languages must be different"
            )
        return attrs


class PhrasebookSerializer(serializers.ModelSerializer):
    """Serializer for phrasebooks."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    phrase_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Phrasebook
        fields = [
            'id', 'user', 'user_email', 'name', 'description', 'category',
            'is_public', 'created_at', 'updated_at', 'phrase_count'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']
    
    def get_phrase_count(self, obj):
        """Get phrase count."""
        return obj.get_phrase_count()


class PhraseSerializer(serializers.ModelSerializer):
    """Serializer for individual phrases."""
    phrasebook_name = serializers.CharField(source='phrasebook.name', read_only=True)
    source_language_display = serializers.CharField(source='get_source_language_display', read_only=True)
    target_language_display = serializers.CharField(source='get_target_language_display', read_only=True)
    practice_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Phrase
        fields = [
            'id', 'phrasebook', 'phrasebook_name', 'source_phrase', 'target_phrase',
            'source_language', 'source_language_display', 'target_language',
            'target_language_display', 'pronunciation', 'audio_url', 'difficulty',
            'tags', 'practice_count', 'last_practiced',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['phrasebook', 'created_at', 'updated_at']


class PhraseCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating phrases."""
    source_phrase = serializers.CharField(max_length=1000)
    target_phrase = serializers.CharField(max_length=1000)
    source_language = serializers.CharField(max_length=10, default='uz')
    target_language = serializers.CharField(max_length=10, default='en')
    pronunciation = serializers.CharField(max_length=200, required=False)
    difficulty = serializers.ChoiceField(
        choices=Phrase.DIFFICULTY_CHOICES, default='beginner'
    )
    tags = serializers.ListField(child=serializers.CharField(max_length=50), required=False)
    
    class Meta:
        model = Phrase
        fields = [
            'source_phrase', 'target_phrase', 'source_language', 'target_language',
            'pronunciation', 'difficulty', 'tags'
        ]
    
    def validate(self, attrs):
        """Validate phrase data."""
        if attrs['source_language'] == attrs['target_language']:
            raise serializers.ValidationError(
                "Source and target languages must be different"
            )
        return attrs


class TranslationHistorySerializer(serializers.ModelSerializer):
    """Serializer for translation history."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    processing_time_ms = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = TranslationHistory
        fields = [
            'id', 'user', 'user_email', 'source_text', 'source_language',
            'target_language', 'translation_result', 'confidence_score',
            'processing_time_ms', 'ip_address', 'user_agent',
            'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class LanguagePairSerializer(serializers.ModelSerializer):
    """Serializer for language pairs."""
    source_language_display = serializers.CharField(source='get_source_language_display', read_only=True)
    target_language_display = serializers.CharField(source='get_target_language_display', read_only=True)
    
    class Meta:
        model = LanguagePair
        fields = [
            'id', 'source_language', 'source_language_display', 'target_language',
            'target_language_display', 'is_active', 'is_default', 'service_provider',
            'daily_limit', 'monthly_limit', 'created_at', 'updated_at'
        ]


class UserVocabularySerializer(serializers.ModelSerializer):
    """Serializer for user vocabulary."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    mastery_level = serializers.IntegerField(read_only=True)
    last_reviewed = serializers.DateTimeField(read_only=True)
    
    class Meta:
        model = UserVocabulary
        fields = [
            'id', 'user', 'user_email', 'word', 'definition', 'pronunciation',
            'translations', 'mastery_level', 'last_reviewed',
            'tags', 'difficulty', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class UserVocabularyCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating vocabulary entries."""
    word = serializers.CharField(max_length=200)
    definition = serializers.CharField(required=False)
    pronunciation = serializers.CharField(max_length=200, required=False)
    difficulty = serializers.ChoiceField(
        choices=UserVocabulary.DIFFICULTY_CHOICES, default='beginner'
    )
    tags = serializers.ListField(child=serializers.CharField(max_length=50), required=False)
    
    class Meta:
        model = UserVocabulary
        fields = [
            'word', 'definition', 'pronunciation', 'difficulty', 'tags'
        ]
    
    def add_translation(self, language, translation, definition=""):
        """Helper method to add translation."""
        self.validated_data['translations'][language] = {
            'translation': translation,
            'definition': definition,
            'added_at': timezone.now().isoformat()
        }


class IdiomSerializer(serializers.ModelSerializer):
    """Serializer for idioms."""
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    difficulty_display = serializers.CharField(source='get_difficulty_display', read_only=True)
    
    class Meta:
        model = Idiom
        fields = [
            'id', 'idiom', 'meaning', 'literal_translation',
            'contextual_translation', 'translations', 'examples',
            'category', 'difficulty', 'created_at', 'updated_at'
        ]


class ConversationPracticeSerializer(serializers.ModelSerializer):
    """Serializer for conversation practice."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    language_pair = LanguagePairSerializer(read_only=True)
    completion_percentage = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = ConversationPractice
        fields = [
            'id', 'user', 'user_email', 'title', 'scenario', 'difficulty',
            'language_pair', 'is_completed', 'completion_percentage',
            'last_accessed', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class VoiceRecordingSerializer(serializers.ModelSerializer):
    """Serializer for voice recordings."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    phrase_source = serializers.CharField(source='phrase.source_phrase', read_only=True)
    duration = serializers.FloatField()
    pronunciation_score = serializers.FloatField(read_only=True)
    
    class Meta:
        model = VoiceRecording
        fields = [
            'id', 'user', 'user_email', 'phrase_source', 'audio_file',
            'duration', 'audio_url', 'transcription',
            'pronunciation_score', 'recording_device',
            'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class TranslationRequestSerializer(serializers.ModelSerializer):
    """Serializer for translation requests."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    texts = serializers.ListField(child=serializers.CharField(max_length=1000))
    translations = serializers.ListField(read_only=True)
    processing_time_ms = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = TranslationRequest
        fields = [
            'id', 'user', 'user_email', 'status', 'source_language',
            'target_language', 'texts', 'translations',
            'processing_started_at', 'completed_at', 'error_message',
            'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class GrammarNoteSerializer(serializers.ModelSerializer):
    """Serializer for grammar notes."""
    translation_id = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = GrammarNote
        fields = [
            'id', 'translation_id', 'title', 'explanation', 'grammar_rule',
            'examples', 'created_at'
        ]
        read_only_fields = ['translation_id', 'created_at']


class ContextExampleSerializer(serializers.ModelSerializer):
    """Serializer for context examples."""
    translation_id = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = ContextExample
        fields = [
            'id', 'translation_id', 'context', 'example_sentence',
            'explanation', 'created_at'
        ]
        read_only_fields = ['translation_id', 'created_at']


class TranslationStatsSerializer(serializers.Serializer):
    """Serializer for translation statistics."""
    total_translations = serializers.IntegerField()
    saved_translations = serializers.IntegerField()
    favorite_translations = serializers.IntegerField()
    languages_spoken = serializers.IntegerField()
    today_translations = serializers.IntegerField()
    average_confidence = serializers.FloatField()
    
    def get_user_stats(self, user):
        """Get user's translation statistics."""
        from .models import Translation
        
        total = Translation.objects.filter(user=user).count()
        saved = Translation.objects.filter(user=user, is_saved=True).count()
        favorite = Translation.objects.filter(user=user, is_favorite=True).count()
        
        # Get unique languages
        languages = Translation.objects.filter(user=user).values_list(
            'source_language', flat=True
        ).distinct().count()
        
        # Get today's translations
        today = timezone.now().date()
        today_count = Translation.objects.filter(
            user=user, created_at__date=today
        ).count()
        
        # Calculate average confidence score
        avg_confidence = Translation.objects.filter(
            user=user, confidence_score__isnull=False
        ).aggregate(avg_score=models.Avg('confidence_score'))['avg_score'] or 0
        
        return {
            'total_translations': total,
            'saved_translations': saved,
            'favorite_translations': favorite,
            'languages_spoken': languages,
            'today_translations': today_count,
            'average_confidence': avg_confidence
        }


class PhrasePracticeSerializer(serializers.Serializer):
    """Serializer for phrase practice."""
    phrase_id = serializers.IntegerField()
    practice_count = serializers.IntegerField()
    is_correct = serializers.BooleanField()
    response_time_ms = serializers.IntegerField()
    
    def validate(self, data):
        """Validate practice attempt."""
        phrase = Phrase.objects.get(id=data['phrase_id'])
        
        if phrase.target_phrase.lower().strip() == data['user_response'].lower().strip():
            data['is_correct'] = True
        
        return data


class VoicePracticeSerializer(serializers.Serializer):
    """Serializer for voice practice."""
    recording_id = serializers.IntegerField()
    pronunciation_score = serializers.FloatField()
    is_clear = serializers.BooleanField()
    
    def validate(self, data):
        """Validate voice practice attempt."""
        recording = VoiceRecording.objects.get(id=data['recording_id'])
        
        # Simple validation - in real app, this would use speech-to-text comparison
        if recording.transcription and data['user_response']:
            similarity = self.calculate_similarity(
                recording.transcription,
                data['user_response']
            )
            data['pronunciation_score'] = similarity
            data['is_clear'] = similarity > 0.8
        
        return data
    
    def calculate_similarity(self, text1, text2):
        """Calculate similarity between two text strings."""
        # Simple similarity calculation (in real app, use more sophisticated algorithms)
        words1 = set(text1.lower().split())
        words2 = set(text2.lower().split())
        intersection = words1.intersection(words2)
        union = words1.union(words2)
        
        if not union:
            return 0.0
        
        return len(intersection) / len(union)


class BatchTranslationSerializer(serializers.Serializer):
    """Serializer for batch translation requests."""
    texts = serializers.ListField(child=serializers.CharField(max_length=1000))
    source_language = serializers.ChoiceField(choices=Translation.LANGUAGE_CHOICES)
    target_language = serializers.ChoiceField(choices=Translation.LANGUAGE_CHOICES)
    
    def validate(self, data):
        """Validate batch translation request."""
        if not data['texts']:
            raise serializers.ValidationError("At least one text is required")
        
        if len(data['texts']) > 100:
            raise serializers.ValidationError("Maximum 100 texts per request")
        
        return data


class VoiceRecordingUploadSerializer(serializers.Serializer):
    """Serializer for uploading voice recordings."""
    phrase_id = serializers.IntegerField()
    audio_file = serializers.FileField()
    
    def validate(self, data):
        """Validate audio file."""
        if not data.get('audio_file'):
            raise serializers.ValidationError("Audio file is required")
        
        # Check file type
        allowed_types = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/ogg']
        file_type = data['audio_file'].content_type
        if file_type not in allowed_types:
            raise serializers.ValidationError(
                f"Unsupported file type: {file_type}. Allowed types: {', '.join(allowed_types)}"
            )
        
        # Check file size (max 10MB)
        if data['audio_file'].size > 10 * 1024 * 1024:
            raise serializers.ValidationError("File size too large. Maximum 10MB allowed")
        
        return data


class VoiceRecordingSerializer(serializers.ModelSerializer):
    """Serializer for voice recordings."""
    phrase_source = serializers.CharField(source='phrase.source_phrase', read_only=True)
    phrase_id = serializers.IntegerField()
    audio_url = serializers.URLField(read_only=True)
    duration = serializers.FloatField()
    transcription = serializers.CharField(read_only=True)
    pronunciation_score = serializers.FloatField(read_only=True)
    recording_device = serializers.CharField(max_length=100, read_only=True)
    
    class Meta:
        model = VoiceRecording
        fields = [
            'id', 'phrase_source', 'phrase_id', 'audio_file',
            'audio_url', 'duration', 'transcription',
            'pronunciation_score', 'recording_device',
            'created_at'
        ]
        read_only_fields = ['audio_url', 'created_at']
