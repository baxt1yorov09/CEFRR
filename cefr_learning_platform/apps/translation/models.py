"""
Models for translation and language learning tools.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import RegexValidator
import uuid

User = get_user_model()


class Translation(models.Model):
    """Translation records for user translations."""
    LANGUAGE_CHOICES = [
        ('uz', 'Uzbek'),
        ('ru', 'Russian'),
        ('en', 'English'),
        ('ko', 'Korean'),
        ('ja', 'Japanese'),
        ('fr', 'French'),
        ('de', 'German'),
        ('es', 'Spanish'),
        ('it', 'Italian'),
        ('zh', 'Chinese'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    
    # Translation Data
    source_text = models.TextField()
    source_language = models.CharField(max_length=10, choices=LANGUAGE_CHOICES, default='uz')
    target_text = models.TextField()
    target_language = models.CharField(max_length=10, choices=LANGUAGE_CHOICES, default='en')
    
    # Metadata
    is_saved = models.BooleanField(default=False)
    is_favorite = models.BooleanField(default=False)
    category = models.CharField(max_length=100, blank=True)
    context = models.TextField(blank=True)
    
    # AI Enhancement
    confidence_score = models.FloatField(null=True, blank=True)
    alternative_translations = models.JSONField(default=list, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'translations'
        verbose_name = 'Translation'
        verbose_name_plural = 'Translations'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='translation_user_created_idx'),
            models.Index(fields=['source_language', 'target_language'], name='translation_lang_pair_idx'),
            models.Index(fields=['is_saved', 'is_favorite'], name='translation_saved_fav_idx'),
            models.Index(fields=['category'], name='translation_category_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.source_text[:50]} → {self.target_text[:50]}"
    
    def get_source_language_display(self):
        """Get display name for source language."""
        languages = {
            'uz': 'Uzbek',
            'ru': 'Russian',
            'en': 'English',
            'ko': 'Korean',
            'ja': 'Japanese',
            'fr': 'French',
            'de': 'German',
            'es': 'Spanish',
            'it': 'Italian',
            'zh': 'Chinese',
        }
        return languages.get(self.source_language, self.source_language.title())
    
    def get_target_language_display(self):
        """Get display name for target language."""
        languages = {
            'uz': 'Uzbek',
            'ru': 'Russian',
            'en': 'English',
            'ko': 'Korean',
            'ja': 'Japanese',
            'fr': 'French',
            'de': 'German',
            'es': 'Spanish',
            'it': 'Italian',
            'zh': 'Chinese',
        }
        return languages.get(self.target_language, self.target_language.title())


class Phrasebook(models.Model):
    """User's personal phrasebook for practice."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='phrasebooks')
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    category = models.CharField(max_length=100)
    is_public = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'phrasebooks'
        verbose_name = 'Phrasebook'
        verbose_name_plural = 'Phrasebooks'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='phrasebook_user_created_idx'),
            models.Index(fields=['category'], name='phrasebook_category_idx'),
            models.Index(fields=['is_public'], name='phrasebook_is_public_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.name}"
    
    def get_phrase_count(self):
        """Get number of phrases in this phrasebook."""
        return self.phrases.count()


class Phrase(models.Model):
    """Individual phrases in phrasebooks."""
    phrasebook = models.ForeignKey(Phrasebook, on_delete=models.CASCADE, related_name='phrases')
    
    # Phrase Data
    source_phrase = models.TextField()
    target_phrase = models.TextField()
    source_language = models.CharField(max_length=10, default='uz')
    target_language = models.CharField(max_length=10, default='en')
    
    # Metadata
    pronunciation = models.TextField(blank=True)
    audio_url = models.URLField(blank=True)
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]

    difficulty = models.CharField(
        max_length=20,
        choices=DIFFICULTY_CHOICES,
        default='beginner'
    )
    tags = models.JSONField(default=list, blank=True)
    
    # Practice Stats
    practice_count = models.IntegerField(default=0)
    last_practiced = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'phrases'
        verbose_name = 'Phrase'
        verbose_name_plural = 'Phrases'
        indexes = [
            models.Index(fields=['phrasebook', 'created_at'], name='phrase_phrasebook_created_idx'),
            models.Index(fields=['difficulty'], name='phrase_difficulty_idx'),
            models.Index(fields=['source_language', 'target_language'], name='phrase_lang_pair_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.source_phrase[:30]} → {self.target_phrase[:30]}"
    
    def mark_practiced(self):
        """Mark phrase as practiced."""
        self.practice_count += 1
        self.last_practiced = timezone.now()
        self.save(update_fields=['practice_count', 'last_practiced'])


class TranslationHistory(models.Model):
    """History of translation requests and results."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='translation_history')
    
    # Request Data
    source_text = models.TextField()
    source_language = models.CharField(max_length=10)
    target_language = models.CharField(max_length=10)
    
    # Results
    translation_result = models.TextField()
    confidence_score = models.FloatField(null=True, blank=True)
    processing_time_ms = models.IntegerField(null=True, blank=True)
    
    # Metadata
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'translation_history'
        verbose_name = 'Translation History'
        verbose_name_plural = 'Translation History'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='history_user_created_idx'),
            models.Index(fields=['source_language', 'target_language'], name='history_lang_pair_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.source_text[:30]}"


class LanguagePair(models.Model):
    """Supported language pairs for translation."""
    source_language = models.CharField(max_length=10, choices=Translation.LANGUAGE_CHOICES)
    target_language = models.CharField(max_length=10, choices=Translation.LANGUAGE_CHOICES)
    is_active = models.BooleanField(default=True)
    is_default = models.BooleanField(default=False)
    
    # Translation Service Configuration
    service_provider = models.CharField(
        max_length=50,
        choices=[
            ('google', 'Google Translate'),
            ('azure', 'Azure Translator'),
            ('deepl', 'DeepL'),
            ('openai', 'OpenAI GPT'),
        ],
        default='google'
    )
    api_key = models.CharField(max_length=200, blank=True)
    
    # Usage Limits
    daily_limit = models.IntegerField(default=1000)
    monthly_limit = models.IntegerField(default=30000)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'language_pairs'
        verbose_name = 'Language Pair'
        verbose_name_plural = 'Language Pairs'
        unique_together = ['source_language', 'target_language']
        indexes = [
            models.Index(fields=['is_active'], name='lang_pair_is_active_idx'),
            models.Index(fields=['is_default'], name='lang_pair_is_default_idx'),
        ]
        ordering = ['source_language', 'target_language']
    
    def __str__(self):
        return f"{self.get_source_language_display()} → {self.get_target_language_display()}"
    
    def get_source_language_display(self):
        """Get display name for source language."""
        languages = {
            'uz': 'Uzbek',
            'ru': 'Russian',
            'en': 'English',
            'ko': 'Korean',
            'ja': 'Japanese',
            'fr': 'French',
            'de': 'grammar',
            'es': 'Spanish',
            'it': 'Italian',
            'zh': 'Chinese',
        }
        return languages.get(self.source_language, self.source_language.title())
    
    def get_target_language_display(self):
        """Get display name for target language."""
        languages = {
            'uz': 'Uzbek',
            'uz': 'Russian',
            'en': 'English',
            'ko': 'Korean',
            'ja': 'Japanese',
            'fr': 'French',
            'de': 'German',
            'es': 'Spanish',
            'it': 'Italian',
            'zh': 'Chinese',
        }
        return languages.get(self.target_language, self.target_language.title())


class TranslationCache(models.Model):
    """Cache for frequently used translations."""
    source_text_hash = models.CharField(max_length=64, unique=True)
    source_language = models.CharField(max_length=10)
    target_language = models.CharField(max_length=10)
    translation = models.TextField()
    usage_count = models.IntegerField(default=0)
    last_accessed = models.DateTimeField(auto_now=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'translation_cache'
        verbose_name = 'Translation Cache'
        verbose_name_plural = 'Translation Cache'
        indexes = [
            models.Index(fields=['source_language', 'target_language'], name='cache_lang_pair_idx'),
            models.Index(fields=['last_accessed'], name='cache_last_accessed_idx'),
            models.Index(fields=['usage_count'], name='cache_usage_count_idx'),
        ]
        ordering = ['-usage_count', '-last_accessed']
    
    def __str__(self):
        return f"{self.source_language} → {self.target_language}: {self.translation[:50]}"


class GrammarNote(models.Model):
    """Grammar explanations for translations."""
    translation = models.ForeignKey(Translation, on_delete=models.CASCADE, related_name='grammar_notes')
    
    title = models.CharField(max_length=200)
    explanation = models.TextField()
    grammar_rule = models.CharField(max_length=100)
    examples = models.JSONField(default=list)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'grammar_notes'
        verbose_name = 'Grammar Note'
        verbose_name_plural = 'Grammar Notes'
        indexes = [
            models.Index(fields=['translation'], name='grammar_note_translation_idx'),
            models.Index(fields=['grammar_rule'], name='grammar_note_rule_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.translation} - {self.title}"


class ContextExample(models.Model):
    """Context examples for better understanding."""
    translation = models.ForeignKey(Translation, on_delete=models.CASCADE, related_name='context_examples')
    
    context = models.CharField(max_length=200)
    example_sentence = models.TextField()
    explanation = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'context_examples'
        verbose_name = 'Context Example'
        verbose_name_plural = 'Context Examples'
        indexes = [
            models.Index(fields=['translation'], name='context_translation_idx'),
            models.Index(fields=['context'], name='context_context_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.translation} - {self.context}"


class UserVocabulary(models.Model):
    """User's personal vocabulary with translations."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='translation_vocabulary')
    
    word = models.CharField(max_length=200)
    definition = models.TextField(blank=True)
    pronunciation = models.CharField(max_length=200, blank=True)
    
    # Translation Data
    translations = models.JSONField(default=dict, blank=True)
    
    # Learning Stats
    mastery_level = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Metadata
    tags = models.JSONField(default=list, blank=True)
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Idiomatic'),
        ('advanced', 'Advanced'),
    ]

    difficulty = models.CharField(
        max_length=20,
        choices=DIFFICULTY_CHOICES,
        default='beginner'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'translation_user_vocabulary'
        verbose_name = 'User Vocabulary'
        verbose_name_plural = 'User Vocabulary'
        indexes = [
            models.Index(fields=['user', 'mastery_level'], name='vocab_user_mastery_idx'),
            models.Index(fields=['difficulty'], name='vocab_difficulty_idx'),
            models.Index(fields=['created_at'], name='vocab_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.word}"
    
    def add_translation(self, language, translation, definition=""):
        """Add or update translation for a word."""
        if not self.translations:
            self.translations = {}
        
        self.translations[language] = {
            'translation': translation,
            'definition': definition,
            'added_at': timezone.now().isoformat()
        }
        self.save(update_fields=['translations', 'updated_at'])
    
    def get_translation(self, language):
        """Get translation for specific language."""
        if self.translations and language in self.translations:
            return self.translations[language]['translation']
        return self.word


class Idiom(models.Model):
    """Idioms and expressions with translations."""
    idiom = models.CharField(max_length=500)
    meaning = models.TextField()
    literal_translation = models.TextField(blank=True)
    contextual_translation = models.TextField(blank=True)
    
    # Language Pairs
    translations = models.JSONField(default=dict, blank=True)
    
    # Usage Examples
    examples = models.JSONField(default=list, blank=True)
    
    # Metadata
    category = models.CharField(max_length=100, blank=True)
    difficulty = models.CharField(
        max_length=20,
        choices=[
            ('common', 'Common'),
            ('formal', 'Formal'),
            ('informal', 'Informal'),
            ('slang', 'Slang'),
            ('proverb', 'Proverb'),
            ('adjective', 'Adjective'),
        ],
        default='common'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'idioms'
        verbose_name = 'Idiom'
        verbose_name_plural = 'Idioms'
        indexes = [
            models.Index(fields=['category'], name='idiom_category_idx'),
            models.Index(fields=['difficulty'], name='idiom_difficulty_idx'),
            models.Index(fields=['created_at'], name='idiom_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.idiom} - {self.meaning[:50]}"


class ConversationPractice(models.Model):
    """Simulated conversation practice for language learning."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='translation_conversations')
    
    title = models.CharField(max_length=200)
    scenario = models.CharField(max_length=100)
    difficulty = models.CharField(
        max_length=20,
        choices=[
            ('beginner', 'Beginner'),
            ('intermediate', 'Intermediate'),
            ('advanced', 'Advanced'),
        ],
        default='beginner'
    )
    
    # Conversation Data
    turns = models.JSONField(default=list)
    language_pair = models.ForeignKey(LanguagePair, on_delete=models.CASCADE)
    
    # Progress
    is_completed = models.BooleanField(default=False)
    completion_percentage = models.IntegerField(default=0)
    last_accessed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'conversation_practice'
        verbose_name = 'Conversation Practice'
        verbose_name_plural = 'Conversation Practices'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='conversation_user_created_idx'),
            models.Index(fields=['difficulty'], name='conversation_difficulty_idx'),
            models.Index(fields=['is_completed'], name='conversation_completed_idx'),
            models.Index(fields=['language_pair'], name='conversation_language_pair_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"


class VoiceRecording(models.Model):
    """Voice recordings for pronunciation practice."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='voice_recordings')
    
    phrase = models.ForeignKey(Phrase, on_delete=models.CASCADE, related_name='voice_recordings')
    
    audio_file = models.FileField(upload_to='voice_recordings/')
    duration = models.FloatField(help_text="Duration in seconds")
    
    # Audio Analysis
    audio_url = models.URLField(blank=True)
    transcription = models.TextField(blank=True)
    pronunciation_score = models.FloatField(null=True, blank=True)
    
    # Metadata
    recording_device = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'voice_recordings'
        verbose_name = 'Voice Recording'
        verbose_name_plural = 'Voice Recordings'
        indexes = [
            models.Index(fields=['phrase', 'created_at'], name='voice_phrase_created_idx'),
            models.Index(fields=['user', 'created_at'], name='voice_user_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.phrase.source_phrase}"


class TranslationRequest(models.Model):
    """Translation requests for batch processing."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='translation_requests')
    
    status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('processing', 'Processing'),
            ('completed', 'Completed'),
            ('failed', 'Failed'),
        ],
        default='pending'
    )
    
    # Request Data
    source_language = models.CharField(max_length=10)
    target_language = models.CharField(max_length=10)
    texts = models.JSONField(default=list)
    
    # Results
    translations = models.JSONField(default=list, blank=True)
    
    # Processing Info
    processing_started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    error_message = models.TextField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'translation_requests'
        verbose_name = 'Translation Request'
        verbose_name_plural = 'Translation Requests'
        indexes = [
            models.Index(fields=['user', 'status', 'created_at'], name='trans_request_user_status_idx'),
            models.Index(fields=['source_language', 'target_language'], name='trans_request_lang_pair_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.source_language} → {self.target_language}"
