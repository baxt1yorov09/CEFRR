"""
Models for speaking practice app with AI integration.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import RegexValidator
import uuid

User = get_user_model()


class SpeakingTopic(models.Model):
    """
    Speaking topics and conversation starters.
    """
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    TOPIC_TYPES = [
        ('conversation', 'General Conversation'),
        ('interview', 'Interview Practice'),
        ('presentation', 'Presentation'),
        ('debate', 'Debate'),
        ('roleplay', 'Role Play'),
        ('storytelling', 'Storytelling'),
        ('pronunciation', 'Pronunciation Practice'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    level = models.CharField(max_length=2, choices=CEFR_LEVELS)
    topic_type = models.CharField(max_length=20, choices=TOPIC_TYPES)
    
    # Content
    prompt = models.TextField(help_text="Initial prompt for the user")
    follow_up_questions = models.JSONField(default=list, blank=True)
    vocabulary_focus = models.JSONField(default=list, blank=True)
    grammar_focus = models.JSONField(default=list, blank=True)
    
    # AI Configuration
    ai_personality = models.CharField(max_length=100, default='friendly_tutor')
    ai_context = models.TextField(blank=True)
    conversation_script = models.JSONField(default=dict, blank=True)
    
    # Duration and difficulty
    estimated_duration = models.IntegerField(help_text="Minutes")
    difficulty_score = models.IntegerField(default=3, help_text="1-10")
    
    # Multimedia
    image_url = models.URLField(blank=True)
    audio_example = models.URLField(blank=True)
    
    # Statistics
    usage_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0.0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'speaking_topics'
        verbose_name = 'Speaking Topic'
        verbose_name_plural = 'Speaking Topics'
        indexes = [
            models.Index(fields=['level']),
            models.Index(fields=['topic_type']),
            models.Index(fields=['is_active']),
            models.Index(fields=['is_featured']),
        ]
    
    def __str__(self):
        return f"{self.title} ({self.level})"


class SpeakingSession(models.Model):
    """
    Individual speaking practice sessions.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='speaking_sessions')
    topic = models.ForeignKey(SpeakingTopic, on_delete=models.CASCADE, related_name='sessions')
    
    # Session details
    session_id = models.UUIDField(default=uuid.uuid4, unique=True)
    title = models.CharField(max_length=200)
    
    # Timing
    started_at = models.DateTimeField(auto_now_add=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    duration_seconds = models.IntegerField(null=True, blank=True)
    
    # AI Configuration
    ai_model = models.CharField(max_length=50, default='gpt-4')
    ai_temperature = models.FloatField(default=0.7)
    ai_max_tokens = models.IntegerField(default=500)
    
    # Performance metrics
    overall_score = models.IntegerField(null=True, blank=True, help_text="0-100")
    fluency_score = models.IntegerField(null=True, blank=True)
    pronunciation_score = models.IntegerField(null=True, blank=True)
    grammar_score = models.IntegerField(null=True, blank=True)
    vocabulary_score = models.IntegerField(null=True, blank=True)
    
    # AI Feedback
    ai_feedback = models.TextField(blank=True)
    strengths = models.JSONField(default=list, blank=True)
    improvements = models.JSONField(default=list, blank=True)
    
    # Status
    is_completed = models.BooleanField(default=False)
    is_rated = models.BooleanField(default=False)
    user_rating = models.IntegerField(null=True, blank=True)
    
    class Meta:
        db_table = 'speaking_sessions'
        verbose_name = 'Speaking Session'
        verbose_name_plural = 'Speaking Sessions'
        indexes = [
            models.Index(fields=['user', 'started_at']),
            models.Index(fields=['topic']),
            models.Index(fields=['is_completed']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"
    
    def calculate_duration(self):
        """Calculate session duration."""
        if self.ended_at and self.started_at:
            self.duration_seconds = int((self.ended_at - self.started_at).total_seconds())
            self.save(update_fields=['duration_seconds'])


class SpeakingMessage(models.Model):
    """
    Individual messages in speaking sessions.
    """
    MESSAGE_TYPES = [
        ('user', 'User Message'),
        ('ai', 'AI Response'),
        ('system', 'System Message'),
    ]
    
    session = models.ForeignKey(SpeakingSession, on_delete=models.CASCADE, related_name='messages')
    message_type = models.CharField(max_length=10, choices=MESSAGE_TYPES)
    
    # Content
    text = models.TextField()
    audio_url = models.URLField(blank=True)
    transcription = models.TextField(blank=True)
    
    # AI Analysis (for user messages)
    sentiment_analysis = models.JSONField(default=dict, blank=True)
    grammar_errors = models.JSONField(default=list, blank=True)
    vocabulary_used = models.JSONField(default=list, blank=True)
    pronunciation_feedback = models.JSONField(default=dict, blank=True)
    
    # Timing
    timestamp = models.DateTimeField(auto_now_add=True)
    processing_time_ms = models.IntegerField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    class Meta:
        db_table = 'speaking_messages'
        verbose_name = 'Speaking Message'
        verbose_name_plural = 'Speaking Messages'
        indexes = [
            models.Index(fields=['session', 'timestamp']),
            models.Index(fields=['message_type']),
        ]
    
    def __str__(self):
        return f"{self.session.title} - {self.message_type}"


class PronunciationAssessment(models.Model):
    """
    Detailed pronunciation assessment for speech.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='pronunciation_assessments')
    session = models.ForeignKey(SpeakingSession, on_delete=models.CASCADE, related_name='pronunciation_assessments')
    message = models.ForeignKey(SpeakingMessage, on_delete=models.CASCADE, related_name='pronunciation_assessments')
    
    # Assessment data
    overall_score = models.IntegerField(help_text="0-100")
    accuracy_score = models.IntegerField(help_text="0-100")
    fluency_score = models.IntegerField(help_text="0-100")
    completeness_score = models.IntegerField(help_text="0-100")
    
    # Detailed feedback
    phoneme_scores = models.JSONField(default=dict, blank=True)
    word_scores = models.JSONField(default=list, blank=True)
    mispronunciations = models.JSONField(default=list, blank=True)
    
    # Audio analysis
    audio_duration_ms = models.IntegerField()
    speech_rate_wpm = models.IntegerField(help_text="Words per minute")
    pause_ratio = models.FloatField(help_text="Ratio of pause time to speech time")
    
    # Recommendations
    practice_words = models.JSONField(default=list, blank=True)
    practice_sounds = models.JSONField(default=list, blank=True)
    tips = models.JSONField(default=list, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'pronunciation_assessments'
        verbose_name = 'Pronunciation Assessment'
        verbose_name_plural = 'Pronunciation Assessments'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['session']),
        ]


class SpeakingGoal(models.Model):
    """
    User speaking practice goals.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='speaking_goals')
    
    goal_type = models.CharField(
        max_length=50,
        choices=[
            ('daily_minutes', 'Daily Practice Minutes'),
            ('weekly_sessions', 'Weekly Sessions'),
            ('fluency_score', 'Target Fluency Score'),
            ('pronunciation', 'Pronunciation Improvement'),
            ('vocabulary', 'Speaking Vocabulary'),
            ('confidence', 'Speaking Confidence'),
        ]
    )
    
    target_value = models.CharField(max_length=200)
    target_date = models.DateField()
    
    # Progress tracking
    current_progress = models.IntegerField(default=0)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'speaking_goals'
        verbose_name = 'Speaking Goal'
        verbose_name_plural = 'Speaking Goals'
        indexes = [
            models.Index(fields=['user', 'is_active']),
            models.Index(fields=['goal_type']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.goal_type}"


class SpeakingProgress(models.Model):
    """
    Track user's speaking progress over time.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='speaking_progress')
    
    # Metrics
    date = models.DateField()
    total_sessions = models.IntegerField(default=0)
    total_minutes = models.IntegerField(default=0)
    average_score = models.FloatField(default=0.0)
    average_fluency = models.FloatField(default=0.0)
    average_pronunciation = models.FloatField(default=0.0)
    
    # Vocabulary usage
    unique_words_used = models.IntegerField(default=0)
    average_sentence_length = models.FloatField(default=0.0)
    
    # Progress indicators
    confidence_level = models.IntegerField(default=0, help_text="0-100")
    improvement_rate = models.FloatField(default=0.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'speaking_progress'
        verbose_name = 'Speaking Progress'
        verbose_name_plural = 'Speaking Progress'
        unique_together = ['user', 'date']
        indexes = [
            models.Index(fields=['user', 'date']),
        ]


class SpeakingChallenge(models.Model):
    """
    Speaking challenges and competitions.
    """
    CHALLENGE_TYPES = [
        ('daily', 'Daily Challenge'),
        ('weekly', 'Weekly Challenge'),
        ('monthly', 'Monthly Challenge'),
        ('special', 'Special Event'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    challenge_type = models.CharField(max_length=20, choices=CHALLENGE_TYPES)
    
    # Requirements
    min_level = models.CharField(max_length=2, choices=SpeakingTopic.CEFR_LEVELS, default='A1')
    max_level = models.CharField(max_length=2, choices=SpeakingTopic.CEFR_LEVELS, default='C2')
    
    # Challenge details
    requirements = models.JSONField(default=dict, blank=True)
    rules = models.JSONField(default=list, blank=True)
    
    # Rewards
    coin_reward = models.IntegerField(default=0)
    xp_reward = models.IntegerField(default=0)
    badge_reward = models.CharField(max_length=100, blank=True)
    
    # Timing
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    
    # Status
    is_active = models.BooleanField(default=False)
    max_participants = models.IntegerField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'speaking_challenges'
        verbose_name = 'Speaking Challenge'
        verbose_name_plural = 'Speaking Challenges'
        indexes = [
            models.Index(fields=['challenge_type']),
            models.Index(fields=['is_active']),
            models.Index(fields=['start_date', 'end_date']),
        ]
    
    def __str__(self):
        return self.title


class UserChallengeParticipation(models.Model):
    """
    User participation in speaking challenges.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenge_participations')
    challenge = models.ForeignKey(SpeakingChallenge, on_delete=models.CASCADE, related_name='participants')
    
    # Progress
    progress_data = models.JSONField(default=dict, blank=True)
    score = models.IntegerField(default=0)
    rank = models.IntegerField(null=True, blank=True)
    
    # Status
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Rewards
    coins_earned = models.IntegerField(default=0)
    xp_earned = models.IntegerField(default=0)
    badge_earned = models.CharField(max_length=100, blank=True)
    
    # Timestamps
    joined_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_challenge_participations'
        verbose_name = 'Challenge Participation'
        verbose_name_plural = 'Challenge Participations'
        unique_together = ['user', 'challenge']
        indexes = [
            models.Index(fields=['user', 'challenge']),
            models.Index(fields=['challenge', 'score']),
        ]
