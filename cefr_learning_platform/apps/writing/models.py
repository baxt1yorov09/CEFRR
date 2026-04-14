"""
Models for writing practice module.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class WritingPrompt(models.Model):
    """Writing prompts for practice."""
    LEVEL_CHOICES = [
        ('A1', 'A1 Beginner'),
        ('A2', 'A2 Elementary'),
        ('B1', 'B1 Intermediate'),
        ('B2', 'B2 Upper-Intermediate'),
        ('C1', 'C1 Advanced'),
        ('C2', 'C2 Proficiency'),
    ]
    
    TYPE_CHOICES = [
        ('descriptive', 'Descriptive'),
        ('narrative', 'Narrative'),
        ('opinion', 'Opinion'),
        ('problem_solution', 'Problem-Solution'),
        ('compare_contrast', 'Compare-Contrast'),
        ('ielts_task1', 'IELTS Task 1'),
        ('ielts_task2', 'IELTS Task 2'),
        ('business_email', 'Business Email'),
        ('formal_letter', 'Formal Letter'),
        ('informal_letter', 'Informal Letter'),
        ('creative', 'Creative Writing'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    instructions = models.TextField(blank=True)
    
    # Requirements
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    prompt_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    min_words = models.IntegerField(default=100)
    max_words = models.IntegerField(null=True, blank=True)
    time_limit_minutes = models.IntegerField(null=True, blank=True)
    
    # Content
    example_text = models.TextField(blank=True)
    useful_phrases = models.JSONField(default=list, blank=True)
    vocabulary_suggestions = models.JSONField(default=list, blank=True)
    
    # Statistics
    usage_count = models.IntegerField(default=0)
    average_score = models.FloatField(default=0)
    attempts_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'writing_prompts'
        verbose_name = 'Writing Prompt'
        verbose_name_plural = 'Writing Prompts'
        indexes = [
            models.Index(fields=['level', 'prompt_type'], name='writing_level_prompt_type_idx'),
            models.Index(fields=['is_active', 'is_featured'], name='writing_is_active_featured_idx'),
            models.Index(fields=['average_score'], name='writing_average_score_idx'),
            models.Index(fields=['created_at'], name='writing_created_at_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.level})"
    
    def update_average_score(self):
        """Update average score."""
        attempts = WritingAttempt.objects.filter(prompt=self)
        if attempts.exists():
            avg_score = attempts.aggregate(avg=models.Avg('overall_score'))['avg']
            self.average_score = avg_score or 0
            self.save(update_fields=['average_score'])


class WritingTemplate(models.Model):
    """Writing templates and guides."""
    TEMPLATE_TYPES = [
        ('opinion_essay', 'Opinion Essay'),
        ('argumentative_essay', 'Argumentative Essay'),
        ('descriptive_essay', 'Descriptive Essay'),
        ('narrative_essay', 'Narrative Essay'),
        ('problem_solution', 'Problem-Solution Essay'),
        ('compare_contrast', 'Compare-Contrast Essay'),
        ('formal_letter', 'Formal Letter'),
        ('informal_letter', 'Informal Letter'),
        ('business_email', 'Business Email'),
        ('report', 'Report'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    template_type = models.CharField(max_length=50, choices=TEMPLATE_TYPES)
    
    # Structure
    structure = models.JSONField(default=dict, blank=True)  # section -> content
    word_distribution = models.JSONField(default=dict, blank=True)  # section -> word count
    
    # Content
    introduction_guide = models.TextField(blank=True)
    body_guide = models.TextField(blank=True)
    conclusion_guide = models.TextField(blank=True)
    
    # Useful phrases
    transition_phrases = models.JSONField(default=list, blank=True)
    linking_words = models.JSONField(default=list, blank=True)
    vocabulary_suggestions = models.JSONField(default=list, blank=True)
    
    # Metadata
    level = models.CharField(max_length=2, choices=WritingPrompt.LEVEL_CHOICES)
    usage_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'writing_templates'
        verbose_name = 'Writing Template'
        verbose_name_plural = 'Writing Templates'
        indexes = [
            models.Index(fields=['template_type', 'level'], name='write_template_type_level_idx'),
            models.Index(fields=['is_active'], name='write_template_active_idx'),
            models.Index(fields=['usage_count'], name='write_template_usage_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.template_type})"
    
    def increment_usage(self):
        """Increment usage count."""
        self.usage_count += 1
        self.save(update_fields=['usage_count'])


class WritingAttempt(models.Model):
    """User writing attempts."""
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('submitted', 'Submitted'),
        ('reviewed', 'Reviewed'),
        ('completed', 'Completed'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='writing_attempts')
    prompt = models.ForeignKey(WritingPrompt, on_delete=models.CASCADE, related_name='attempts')
    
    # Content
    title = models.CharField(max_length=200, blank=True)
    content = models.TextField()
    
    # Metadata
    word_count = models.IntegerField(default=0)
    time_taken_minutes = models.IntegerField(null=True, blank=True)
    
    # AI Analysis Results
    overall_score = models.FloatField(null=True, blank=True)
    task_response_score = models.FloatField(null=True, blank=True)
    coherence_score = models.FloatField(null=True, blank=True)
    vocabulary_score = models.FloatField(null=True, blank=True)
    grammar_score = models.FloatField(null=True, blank=True)
    
    # AI Feedback
    strengths = models.JSONField(default=list, blank=True)
    weaknesses = models.JSONField(default=list, blank=True)
    suggestions = models.JSONField(default=list, blank=True)
    detailed_feedback = models.TextField(blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    
    # Timestamps
    started_at = models.DateTimeField(auto_now_add=True)
    submitted_at = models.DateTimeField(null=True, blank=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'writing_attempts'
        verbose_name = 'Writing Attempt'
        verbose_name_plural = 'Writing Attempts'
        indexes = [
            models.Index(fields=['user', 'status'], name='writing_user_status_idx'),
            models.Index(fields=['prompt', 'status'], name='writing_prompt_status_idx'),
            models.Index(fields=['overall_score'], name='writing_overall_score_idx'),
            models.Index(fields=['submitted_at'], name='writing_submitted_at_idx'),
        ]
        ordering = ['-submitted_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.prompt.title}"
    
    def calculate_word_count(self):
        """Calculate word count."""
        if self.content:
            self.word_count = len(self.content.split())
            self.save(update_fields=['word_count'])
    
    def submit_for_review(self):
        """Submit attempt for AI review."""
        self.status = 'submitted'
        self.submitted_at = timezone.now()
        self.save(update_fields=['status', 'submitted_at'])
    
    def complete_review(self):
        """Mark review as completed."""
        self.status = 'completed'
        self.reviewed_at = timezone.now()
        self.save(update_fields=['status', 'reviewed_at'])


class GrammarCorrection(models.Model):
    """Grammar corrections for writing attempts."""
    ERROR_TYPES = [
        ('grammar', 'Grammar'),
        ('spelling', 'Spelling'),
        ('punctuation', 'Punctuation'),
        ('vocabulary', 'Vocabulary'),
        ('structure', 'Sentence Structure'),
        ('article', 'Article Usage'),
        ('preposition', 'Preposition'),
        ('tense', 'Tense'),
        ('subject_verb', 'Subject-Verb Agreement'),
        ('word_choice', 'Word Choice'),
    ]
    
    SEVERITY_LEVELS = [
        ('minor', 'Minor'),
        ('moderate', 'Moderate'),
        ('major', 'Major'),
        ('critical', 'Critical'),
    ]
    
    attempt = models.ForeignKey(WritingAttempt, on_delete=models.CASCADE, related_name='grammar_corrections')
    
    # Error details
    error_type = models.CharField(max_length=50, choices=ERROR_TYPES)
    severity = models.CharField(max_length=20, choices=SEVERITY_LEVELS, default='moderate')
    
    # Original and corrected
    original_text = models.CharField(max_length=500)
    corrected_text = models.CharField(max_length=500)
    explanation = models.TextField()
    
    # Position in text
    start_position = models.IntegerField()
    end_position = models.IntegerField()
    
    # Learning data
    is_learned = models.BooleanField(default=False)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'grammar_corrections'
        verbose_name = 'Grammar Correction'
        verbose_name_plural = 'Grammar Corrections'
        indexes = [
            models.Index(fields=['attempt', 'error_type'], name='grammar_attempt_error_type_idx'),
            models.Index(fields=['severity'], name='grammar_severity_idx'),
            models.Index(fields=['is_learned'], name='grammar_is_learned_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.error_type}: {self.original_text} → {self.corrected_text}"
    
    def mark_learned(self):
        """Mark correction as learned."""
        self.is_learned = True
        self.last_reviewed = timezone.now()
        self.save(update_fields=['is_learned', 'last_reviewed'])


class WritingReview(models.Model):
    """Peer reviews for writing attempts."""
    RATING_CHOICES = [
        (1, '1 Star'),
        (2, '2 Stars'),
        (3, '3 Stars'),
        (4, '4 Stars'),
        (5, '5 Stars'),
    ]
    
    reviewer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='given_reviews')
    attempt = models.ForeignKey(WritingAttempt, on_delete=models.CASCADE, related_name='peer_reviews')
    
    # Review content
    rating = models.IntegerField(choices=RATING_CHOICES)
    feedback = models.TextField()
    
    # Specific feedback areas
    structure_feedback = models.TextField(blank=True)
    content_feedback = models.TextField(blank=True)
    grammar_feedback = models.TextField(blank=True)
    vocabulary_feedback = models.TextField(blank=True)
    
    # Suggestions
    suggestions = models.JSONField(default=list, blank=True)
    
    # Status
    is_helpful = models.BooleanField(default=False)
    is_reported = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'writing_reviews'
        verbose_name = 'Writing Review'
        verbose_name_plural = 'Writing Reviews'
        unique_together = ('reviewer', 'attempt')
        indexes = [
            models.Index(fields=['attempt', 'rating'], name='write_attempt_rating_idx'),
            models.Index(fields=['reviewer', 'created_at'], name='write_reviewer_created_idx'),
            models.Index(fields=['is_helpful'], name='write_is_helpful_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.reviewer.email} - {self.attempt.prompt.title} - {self.rating} stars"


class WritingProgress(models.Model):
    """Track user's writing progress."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='writing_progress')
    
    # Statistics
    total_attempts = models.IntegerField(default=0)
    completed_attempts = models.IntegerField(default=0)
    total_words_written = models.IntegerField(default=0)
    average_word_count = models.FloatField(default=0)
    
    # Performance metrics
    average_score = models.FloatField(default=0)
    average_grammar_score = models.FloatField(default=0)
    average_vocabulary_score = models.FloatField(default=0)
    
    # Streak tracking
    current_streak_days = models.IntegerField(default=0)
    longest_streak_days = models.IntegerField(default=0)
    last_writing_date = models.DateField(null=True, blank=True)
    
    # Level tracking
    current_level = models.CharField(max_length=2, choices=WritingPrompt.LEVEL_CHOICES, default='A1')
    level_progress = models.FloatField(default=0.0)  # 0-100
    
    # Skill areas
    grammar_skill = models.FloatField(default=0.0)
    vocabulary_skill = models.FloatField(default=0.0)
    coherence_skill = models.FloatField(default=0.0)
    task_response_skill = models.FloatField(default=0.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'writing_progress'
        verbose_name = 'Writing Progress'
        verbose_name_plural = 'Writing Progress'
        indexes = [
            models.Index(fields=['current_streak_days'], name='write_current_streak_idx'),
            models.Index(fields=['current_level'], name='write_current_level_idx'),
            models.Index(fields=['last_writing_date'], name='write_last_writing_date_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} Writing Progress"
    
    def update_streak(self):
        """Update writing streak."""
        today = timezone.now().date()
        
        if self.last_writing_date == today - timezone.timedelta(days=1):
            self.current_streak_days += 1
            self.longest_streak_days = max(self.longest_streak_days, self.current_streak_days)
        elif self.last_writing_date < today - timezone.timedelta(days=1):
            self.current_streak_days = 1
        
        self.last_writing_date = today
        self.save(update_fields=['current_streak_days', 'longest_streak_days', 'last_writing_date'])
    
    def update_average_scores(self):
        """Update average performance scores."""
        attempts = WritingAttempt.objects.filter(user=self.user, status='completed')
        
        if attempts.exists():
            avg_overall = attempts.aggregate(avg=models.Avg('overall_score'))['avg']
            avg_grammar = attempts.aggregate(avg=models.Avg('grammar_score'))['avg']
            avg_vocabulary = attempts.aggregate(avg=models.Avg('vocabulary_score'))['avg']
            
            self.average_score = avg_overall or 0
            self.average_grammar_score = avg_grammar or 0
            self.average_vocabulary_score = avg_vocabulary or 0
        
        self.save(update_fields=['average_score', 'average_grammar_score', 'average_vocabulary_score'])


class WritingChallenge(models.Model):
    """Writing challenges for users."""
    CHALLENGE_TYPES = [
        ('daily', 'Daily Challenge'),
        ('weekly', 'Weekly Challenge'),
        ('monthly', 'Monthly Challenge'),
        ('streak', 'Writing Streak'),
        ('word_count', 'Word Count Challenge'),
        ('variety', 'Topic Variety'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    challenge_type = models.CharField(max_length=20, choices=CHALLENGE_TYPES)
    
    # Requirements
    target_attempts = models.IntegerField(default=1)
    target_words = models.IntegerField(default=0)
    target_score = models.FloatField(default=0)
    target_days = models.IntegerField(default=0)
    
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
        db_table = 'writing_challenges'
        verbose_name = 'Writing Challenge'
        verbose_name_plural = 'Writing Challenges'
        indexes = [
            models.Index(fields=['challenge_type', 'is_active'], name='write_challenge_type_idx'),
            models.Index(fields=['is_active'], name='write_challenge_active_idx'),
            models.Index(fields=['start_date', 'end_date'], name='write_challenge_date_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title}"


class UserChallengeProgress(models.Model):
    """User progress in writing challenges."""
    STATUS_CHOICES = [
        ('not_started', 'Not Started'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='writing_challenge_progress')
    challenge = models.ForeignKey(WritingChallenge, on_delete=models.CASCADE, related_name='user_progress')
    
    # Progress tracking
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='not_started')
    attempts_completed = models.IntegerField(default=0)
    words_written = models.IntegerField(default=0)
    average_score = models.FloatField(default=0)
    days_completed = models.IntegerField(default=0)
    
    # Progress details
    progress_percentage = models.FloatField(default=0)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    started_at = models.DateTimeField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_writing_challenge_progress'
        verbose_name = 'User Writing Challenge Progress'
        verbose_name_plural = 'User Writing Challenge Progress'
        unique_together = ('user', 'challenge')
        indexes = [
            models.Index(fields=['user', 'status'], name='write_user_status_idx'),
            models.Index(fields=['challenge', 'status'], name='write_challenge_status_idx'),
            models.Index(fields=['completed_at'], name='write_completed_at_idx'),
        ]
        ordering = ['-updated_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.challenge.title}"


class WritingVocabulary(models.Model):
    """Vocabulary learned from writing practice."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='writing_vocabulary')
    
    # Source information
    source_type = models.CharField(
        max_length=20,
        choices=[
            ('prompt', 'Writing Prompt'),
            ('template', 'Writing Template'),
            ('feedback', 'AI Feedback'),
            ('review', 'Peer Review'),
        ]
    )
    source_id = models.IntegerField()
    
    # Word information
    word = models.CharField(max_length=100)
    definition = models.TextField()
    pronunciation = models.CharField(max_length=200, blank=True)
    example_sentence = models.TextField()
    
    # Context
    context = models.TextField(blank=True)
    usage_frequency = models.IntegerField(default=0)
    
    # Learning tracking
    mastery_level = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'writing_vocabulary'
        verbose_name = 'Writing Vocabulary'
        verbose_name_plural = 'Writing Vocabulary'
        indexes = [
            models.Index(fields=['user', 'word'], name='writing_vocab_user_word_idx'),
            models.Index(fields=['source_type', 'source_id'], name='writing_vocab_source_idx'),
            models.Index(fields=['mastery_level'], name='writing_vocab_mastery_idx'),
            models.Index(fields=['created_at'], name='writing_vocab_created_idx'),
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


class WritingFeedback(models.Model):
    """AI feedback for writing attempts."""
    attempt = models.OneToOneField(WritingAttempt, on_delete=models.CASCADE, related_name='ai_feedback')
    
    # Analysis results
    readability_score = models.FloatField(null=True, blank=True)
    complexity_score = models.FloatField(null=True, blank=True)
    fluency_score = models.FloatField(null=True, blank=True)
    
    # Detailed analysis
    sentence_analysis = models.JSONField(default=dict, blank=True)
    vocabulary_analysis = models.JSONField(default=dict, blank=True)
    grammar_analysis = models.JSONField(default=dict, blank=True)
    structure_analysis = models.JSONField(default=dict, blank=True)
    
    # Recommendations
    recommended_improvements = models.JSONField(default=list, blank=True)
    suggested_vocabulary = models.JSONField(default=list, blank=True)
    structure_suggestions = models.JSONField(default=list, blank=True)
    
    # Learning resources
    recommended_resources = models.JSONField(default=list, blank=True)
    practice_exercises = models.JSONField(default=list, blank=True)
    
    # Timestamps
    generated_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'writing_feedback'
        verbose_name = 'Writing Feedback'
        verbose_name_plural = 'Writing Feedback'
        indexes = [
            models.Index(fields=['attempt'], name='writing_feedback_attempt_idx'),
            models.Index(fields=['generated_at'], name='writing_feedback_generated_idx'),
        ]
        ordering = ['-generated_at']
    
    def __str__(self):
        return f"Feedback for {self.attempt.user.email} - {self.attempt.prompt.title}"


class WritingStreak(models.Model):
    """Daily writing streak tracking."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='writing_streaks')
    
    # Streak details
    date = models.DateField()
    words_written = models.IntegerField(default=0)
    attempts_made = models.IntegerField(default=0)
    time_spent_minutes = models.IntegerField(default=0)
    
    # Achievement
    goal_met = models.BooleanField(default=False)
    bonus_earned = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'writing_streaks'
        verbose_name = 'Writing Streak'
        verbose_name_plural = 'Writing Streaks'
        unique_together = ('user', 'date')
        indexes = [
            models.Index(fields=['user', 'date'], name='writing_streak_user_date_idx'),
            models.Index(fields=['date'], name='writing_streak_date_idx'),
            models.Index(fields=['goal_met'], name='writing_streak_goal_met_idx'),
        ]
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.user.email} - {self.date}"
