"""
Models for AI chatbot and conversation practice.
"""
from lzma import MODE_FAST
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Conversation(models.Model):
    """Chat conversation sessions."""
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('paused', 'Paused'),
        ('ended', 'Ended'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='conversations')
    
    # AI Configuration
    PERSONALITY_CHOICES = [
        ('alex', 'Alex - Friendly'),
        ('emma', 'Emma - Supportive'),
        ('james', 'James - Teacher'),
        ('sarah', 'Sarah - Cool'),
        ('mike', 'Mike - Humorous'),
        ('lisa', 'Lisa - Business'),
    ]

    personality = models.CharField(
        max_length=50,
        choices=PERSONALITY_CHOICES,
        default='alex'
    )
    # Conversation Settings
    MODE_CHOICES = [
        ('free', 'Free Conversation'),
        ('topic', 'Topic-Based'),
        ('situation', 'Situation Practice'),
        ('debate', 'Debate Mode'),
    ]
    mode = models.CharField(
        max_length=50,
        choices=MODE_CHOICES,
        default='free'
    )
    
    topic = models.CharField(max_length=100, blank=True)
    situation = models.CharField(max_length=100, blank=True)
    
    # Status and Metadata
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    title = models.CharField(max_length=200, default='New Conversation')
    
    # Statistics
    message_count = models.IntegerField(default=0)
    duration_minutes = models.IntegerField(default=0)
    words_learned = models.IntegerField(default=0)
    corrections_received = models.IntegerField(default=0)
    
    # Timestamps
    started_at = models.DateTimeField(auto_now_add=True)
    last_message_at = models.DateTimeField(auto_now=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'chatbot_conversations'
        verbose_name = 'Conversation'
        verbose_name_plural = 'Conversations'
        indexes = [
            models.Index(fields=['user', 'status', 'started_at'], name='conv_user_status_started_idx'),
            models.Index(fields=['personality', 'mode'], name='conv_personality_mode_idx'),
            models.Index(fields=['status', 'last_message_at'], name='conv_status_lastmsg_idx'),
        ]
        ordering = ['-started_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"
    
    def end_conversation(self):
        """End the conversation."""
        self.status = 'ended'
        self.ended_at = timezone.now()
        self.save(update_fields=['status', 'ended_at'])
    
    def get_duration_minutes(self):
        """Calculate conversation duration in minutes."""
        if self.ended_at:
            return int((self.ended_at - self.started_at).total_seconds() / 60)
        else:
            return int((timezone.now() - self.started_at).total_seconds() / 60)


class ChatMessage(models.Model):
    """Individual chat messages."""
    MESSAGE_TYPES = [
        ('text', 'Text Message'),
        ('voice', 'Voice Message'),
        ('correction', 'Correction Message'),
        ('system', 'System Message'),
    ]
    
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='messages')
    
    # Message Content
    text = models.TextField()
    message_type = models.CharField(max_length=20, choices=MESSAGE_TYPES, default='text')
    is_user = models.BooleanField(default=False)
    
    # Voice Message Data
    audio_file = models.FileField(upload_to='voice_messages/', null=True, blank=True)
    transcription = models.TextField(blank=True)
    duration_seconds = models.FloatField(null=True, blank=True)
    
    # Correction Data
    original_text = models.TextField(blank=True)
    corrections = models.JSONField(default=list, blank=True)
    has_errors = models.BooleanField(default=False)
    
    # AI Analysis
    sentiment_score = models.FloatField(null=True, blank=True)
    complexity_score = models.FloatField(null=True, blank=True)
    grammar_score = models.FloatField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chatbot_chat_messages'
        verbose_name = 'Chat Message'
        verbose_name_plural = 'Chat Messages'
        indexes = [
            models.Index(['conversation', 'created_at'], name='msg_conv_created_idx'),
            models.Index(['is_user', 'created_at'], name='msg_user_created_idx'),
            models.Index(['message_type'], name='msg_type_idx'),
        ]
        ordering = ['created_at']
    
    def __str__(self):
        return f"{self.conversation.title} - {'User' if self.is_user else 'AI'}: {self.text[:50]}"


class GrammarCorrection(models.Model):
    """Grammar corrections for user messages."""
    ERROR_TYPES = [
        ('grammar', 'Grammar Error'),
        ('spelling', 'Spelling Error'),
        ('punctuation', 'Punctuation Error'),
        ('word_choice', 'Word Choice'),
        ('tense', 'Tense Error'),
        ('subject_verb', 'Subject-Verb Agreement'),
        ('preposition', 'Preposition Error'),
        ('article', 'Article Error'),
    ]
    
    SEVERITY_LEVELS = [
        ('minor', 'Minor'),
        ('moderate', 'Moderate'),
        ('major', 'Major'),
        ('critical', 'Critical'),
    ]
    
    message = models.ForeignKey(ChatMessage, on_delete=models.CASCADE, related_name='grammar_corrections')
    
    # Error Details
    error_type = models.CharField(max_length=50, choices=ERROR_TYPES)
    severity = models.CharField(max_length=20, choices=SEVERITY_LEVELS, default='moderate')
    
    # Original and Corrected
    original_text = models.CharField(max_length=500)
    corrected_text = models.CharField(max_length=500)
    explanation = models.TextField()
    
    # Position in text
    start_position = models.IntegerField()
    end_position = models.IntegerField()
    
    # Learning Data
    is_learned = models.BooleanField(default=False)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chatbot_grammar_corrections'
        verbose_name = 'Grammar Correction'
        verbose_name_plural = 'Grammar Corrections'
        indexes = [
            models.Index(['message', 'error_type'], name='corr_msg_error_idx'),
            models.Index(['severity'], name='corr_severity_idx'),
            models.Index(['is_learned'], name='corr_learned_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.error_type}: {self.original_text} → {self.corrected_text}"
    
    def mark_learned(self):
        """Mark correction as learned."""
        self.is_learned = True
        self.last_reviewed = timezone.now()
        self.save(update_fields=['is_learned', 'last_reviewed'])


class VocabularyLearned(models.Model):
    """Vocabulary learned during conversations."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learned_vocabulary')
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='learned_vocabulary')
    
    # Word Data
    word = models.CharField(max_length=100)
    definition = models.TextField(blank=True)
    pronunciation = models.CharField(max_length=200, blank=True)
    example_sentence = models.TextField()
    
    # Learning Context
    context = models.TextField(blank=True)
    difficulty_level = models.CharField(
        max_length=20,
        choices=[
            ('beginner', 'Beginner'),
            ('intermediate', 'Intermediate'),
            ('advanced', 'Advanced'),
        ],
        default='beginner'
    )
    
    # Mastery Tracking
    mastery_score = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chatbot_vocabulary_learned'
        verbose_name = 'Vocabulary Learned'
        verbose_name_plural = 'Vocabulary Learned'
        indexes = [
            models.Index(['user', 'created_at'], name='chatbot_vocab_user_created_idx'),
            models.Index(['word'], name='chatbot_vocab_word_idx'),
            models.Index(['difficulty_level'], name='chatbot_vocab_difficulty_idx'),
            models.Index(['mastery_score'], name='chatbot_vocab_mastery_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.word}"
    
    def increment_mastery(self, increment=0.1):
        """Increase mastery score."""
        self.mastery_score = min(1.0, self.mastery_score + increment)
        self.review_count += 1
        self.last_reviewed = timezone.now()
        self.save(update_fields=['mastery_score', 'review_count', 'last_reviewed'])


class ChatAchievement(models.Model):
    """Chat-related achievements and badges."""
    ACHIEVEMENT_TYPES = [
        ('messages', 'Message Count'),
        ('streak', 'Conversation Streak'),
        ('accuracy', 'Accuracy Achievement'),
        ('vocabulary', 'Vocabulary Achievement'),
        ('time', 'Time Achievement'),
        ('correction', 'Correction Achievement'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='chat_achievements')
    
    # Achievement Details
    name = models.CharField(max_length=100)
    description = models.TextField()
    achievement_type = models.CharField(max_length=20, choices=ACHIEVEMENT_TYPES)
    icon = models.CharField(max_length=50)
    
    # Progress
    current_value = models.IntegerField(default=0)
    target_value = models.IntegerField()
    is_unlocked = models.BooleanField(default=False)
    
    # Metadata
    badge_color = models.CharField(max_length=20, default='primary')
    points_awarded = models.IntegerField(default=0)
    
    # Timestamps
    unlocked_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'chat_achievements'
        verbose_name = 'Chat Achievement'
        verbose_name_plural = 'Chat Achievements'
        indexes = [
            models.Index(['user', 'is_unlocked'], name='ach_user_unlocked_idx'),
            models.Index(['achievement_type'], name='ach_type_idx'),
            models.Index(['is_unlocked', 'unlocked_at'], name='ach_unlocked_date_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.name}"
    
    def update_progress(self, increment=1):
        """Update achievement progress."""
        self.current_value = min(self.target_value, self.current_value + increment)
        
        if self.current_value >= self.target_value and not self.is_unlocked:
            self.is_unlocked = True
            self.unlocked_at = timezone.now()
        
        self.save(update_fields=['current_value', 'is_unlocked', 'unlocked_at'])


class UserChatStats(models.Model):
    """User's chat statistics and progress."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='chat_stats')
    
    # Message Statistics
    total_messages = models.IntegerField(default=0)
    total_voice_messages = models.IntegerField(default=0)
    total_conversations = models.IntegerField(default=0)
    
    # Time Statistics
    total_chat_time_minutes = models.IntegerField(default=0)
    average_session_minutes = models.FloatField(default=0.0)
    
    # Learning Statistics
    total_corrections = models.IntegerField(default=0)
    words_learned = models.IntegerField(default=0)
    grammar_accuracy = models.FloatField(default=0.0)
    
    # Streak Statistics
    current_streak_days = models.IntegerField(default=0)
    longest_streak_days = models.IntegerField(default=0)
    last_chat_date = models.DateField(null=True, blank=True)
    
    # Achievement Statistics
    total_achievements = models.IntegerField(default=0)
    total_points = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_chat_stats'
        verbose_name = 'User Chat Stats'
        verbose_name_plural = 'User Chat Stats'
        indexes = [
            models.Index(['current_streak_days'], name='stats_streak_idx'),
            models.Index(['total_messages'], name='stats_messages_idx'),
            models.Index(['last_chat_date'], name='stats_lastchat_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} Stats"
    
    def update_streak(self):
        """Update conversation streak."""
        today = timezone.now().date()
        
        if self.last_chat_date == today - timezone.timedelta(days=1):
            self.current_streak_days += 1
            self.longest_streak_days = max(self.longest_streak_days, self.current_streak_days)
        elif self.last_chat_date < today - timezone.timedelta(days=1):
            self.current_streak_days = 1
        
        self.last_chat_date = today
        self.save(update_fields=['current_streak_days', 'longest_streak_days', 'last_chat_date'])
    
    def update_accuracy(self, total_messages, error_messages):
        """Update grammar accuracy."""
        if total_messages > 0:
            self.grammar_accuracy = ((total_messages - error_messages) / total_messages) * 100
            self.save(update_fields=['grammar_accuracy'])


class VoiceRecording(models.Model):
    """Voice recordings for chat conversations."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='chat_voice_recordings')
    message = models.OneToOneField(ChatMessage, on_delete=models.CASCADE, related_name='voice_recording')
    
    # Audio Data
    audio_file = models.FileField(upload_to='chat_voice/')
    duration_seconds = models.FloatField()
    file_size_bytes = models.IntegerField()
    
    # Analysis Results
    transcription = models.TextField()
    pronunciation_score = models.FloatField(null=True, blank=True)
    fluency_score = models.FloatField(null=True, blank=True)
    confidence_score = models.FloatField(null=True, blank=True)
    
    # Speech Analysis
    words_per_minute = models.FloatField(null=True, blank=True)
    pause_count = models.IntegerField(default=0)
    filler_words_count = models.IntegerField(default=0)
    
    # Processing Status
    processing_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('processing', 'Processing'),
            ('completed', 'Completed'),
            ('failed', 'Failed'),
        ],
        default='pending'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    processed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'chatbot_voice_recordings'
        verbose_name = 'Voice Recording'
        verbose_name_plural = 'Voice Recordings'
        indexes = [
            models.Index(['user', 'created_at'], name='chatbot_voice_user_idx'),
            models.Index(['processing_status'], name='chatbot_voice_status_idx'),
            models.Index(['pronunciation_score'], name='chatbot_voice_pron_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.message.conversation.title}"


class ConversationTopic(models.Model):
    """Predefined conversation topics."""
    CATEGORY_CHOICES = [
        ('technology', 'Technology & Gadgets'),
        ('travel', 'Travel & Tourism'),
        ('food', 'Food & Cooking'),
        ('sports', 'Sports & Fitness'),
        ('entertainment', 'Movies & TV Shows'),
        ('books', 'Books & Reading'),
        ('work', 'Work & Career'),
        ('daily', 'Daily Life'),
        ('culture', 'Culture & Society'),
        ('hobbies', 'Hobbies & Interests'),
    ]
    
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.TextField()
    
    # Difficulty and Target Audience
    min_level = models.CharField(
        max_length=10,
        choices=[
            ('A1', 'A1 Beginner'),
            ('A2', 'A2 Elementary'),
            ('B1', 'B1 Intermediate'),
            ('B2', 'B2 Upper Intermediate'),
            ('C1', 'C1 Advanced'),
            ('C2', 'C2 Proficiency'),
        ],
        default='B1'
    )
    max_level = models.CharField(
        max_length=10,
        choices=[
            ('A1', 'A1 Beginner'),
            ('A2', 'A2 Elementary'),
            ('B1', 'B1 Intermediate'),
            ('B2', 'B2 Upper Intermediate'),
            ('C1', 'C1 Advanced'),
            ('C2', 'C2 Proficiency'),
        ],
        default='C2'
    )
    
    # Topic Content
    starter_questions = models.JSONField(default=list)
    vocabulary_suggestions = models.JSONField(default=list)
    cultural_notes = models.TextField(blank=True)
    
    # Usage Statistics
    usage_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0.0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'conversation_topics'
        verbose_name = 'Conversation Topic'
        verbose_name_plural = 'Conversation Topics'
        indexes = [
            models.Index(['category', 'is_active'], name='topic_category_active_idx'),
            models.Index(['is_featured'], name='topic_featured_idx'),
            models.Index(['usage_count'], name='topic_usage_idx'),
        ]
        ordering = ['-usage_count', '-average_rating']
    
    def __str__(self):
        return f"{self.name} ({self.category})"
    
    def increment_usage(self):
        """Increment usage count."""
        self.usage_count += 1
        self.save(update_fields=['usage_count'])


class SituationRoleplay(models.Model):
    """Situation-based roleplay scenarios."""
    name = models.CharField(max_length=100)
    description = models.TextField()
    
    # Scenario Details
    scenario_type = models.CharField(
        max_length=50,
        choices=[
            ('restaurant', 'At a Restaurant'),
            ('job_interview', 'Job Interview'),
            ('doctor', 'Doctor\'s Appointment'),
            ('shopping', 'Shopping for Clothes'),
            ('complaint', 'Making a Complaint'),
            ('directions', 'Asking for Directions'),
            ('phone', 'Phone Call'),
            ('meeting', 'Meeting New People'),
            ('hotel', 'Hotel Check-in'),
            ('airport', 'At the Airport'),
        ]
    )
    
    # Difficulty Level
    difficulty = models.CharField(
        max_length=20,
        choices=[
            ('beginner', 'Beginner'),
            ('intermediate', 'Intermediate'),
            ('advanced', 'Advanced'),
        ],
        default='intermediate'
    )
    
    # Roleplay Content
    user_role = models.CharField(max_length=100)
    ai_role = models.CharField(max_length=100)
    context = models.TextField()
    objectives = models.JSONField(default=list)
    
    # Sample Dialogue
    starter_dialogue = models.JSONField(default=list)
    key_phrases = models.JSONField(default=list)
    
    # Usage Statistics
    usage_count = models.IntegerField(default=0)
    completion_rate = models.FloatField(default=0.0)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'situation_roleplay'
        verbose_name = 'Situation Roleplay'
        verbose_name_plural = 'Situation Roleplays'
        indexes = [
            models.Index(['scenario_type', 'difficulty'], name='sitrep_type_diff_idx'),
            models.Index(['is_active'], name='sitrep_active_idx'),
            models.Index(['usage_count'], name='sitrep_usage_idx'),
        ]
        ordering = ['-usage_count']
    
    def __str__(self):
        return f"{self.name} ({self.scenario_type})"
    
    def increment_usage(self, completed=False):
        """Increment usage and update completion rate."""
        self.usage_count += 1
        if completed:
            # Update completion rate (simplified calculation)
            self.completion_rate = (self.completion_rate * (self.usage_count - 1) + 100) / self.usage_count
        self.save(update_fields=['usage_count', 'completion_rate'])
