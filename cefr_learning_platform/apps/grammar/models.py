"""
Models for Grammar Learning Module.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class GrammarTopic(models.Model):
    """Master grammar topics database."""
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    CATEGORIES = [
        ('tenses', 'Tenses'),
        ('articles', 'Articles'),
        ('modals', 'Modal Verbs'),
        ('conditionals', 'Conditionals'),
        ('passive_voice', 'Passive Voice'),
        ('prepositions', 'Prepositions'),
        ('pronouns', 'Pronouns'),
        ('adjectives', 'Adjectives'),
        ('adverbs', 'Adverbs'),
        ('nouns', 'Nouns'),
        ('verbs', 'Verbs'),
        ('sentence_structure', 'Sentence Structure'),
        ('reported_speech', 'Reported Speech'),
        ('phrasal_verbs', 'Phrasal Verbs'),
        ('linking_words', 'Linking Words'),
    ]
    
    # Basic Information
    title = models.CharField(max_length=200, db_index=True)
    slug = models.SlugField(unique=True, max_length=200)
    level = models.CharField(max_length=2, choices=CEFR_LEVELS, db_index=True)
    category = models.CharField(max_length=50, choices=CATEGORIES, db_index=True)
    difficulty = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(10)], default=1)
    
    # Content
    description = models.TextField()
    explanation = models.TextField()  # Full explanation with examples
    form_text = models.TextField()  # How to form the structure
    usage_rules = models.JSONField(default=list, blank=True)  # When and how to use
    time_markers = models.JSONField(default=list, blank=True)  # Signal words
    common_mistakes = models.JSONField(default=list, blank=True)  # Common errors
    examples = models.JSONField(default=list, blank=True)  # Example sentences
    
    # Metadata
    duration_minutes = models.IntegerField(default=15)
    exercise_count = models.IntegerField(default=0)
    video_url = models.URLField(blank=True)
    icon = models.CharField(max_length=50, default='📚')
    color = models.CharField(max_length=7, default='#3B82F6')  # Hex color
    
    # Ordering
    order = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'grammar_topics'
        verbose_name = 'Grammar Topic'
        verbose_name_plural = 'Grammar Topics'
        ordering = ['level', 'category', 'order']
        indexes = [
            models.Index(fields=['level', 'category']),
            models.Index(fields=['slug']),
        ]
    
    def __str__(self):
        return f"{self.title} ({self.level})"


class GrammarExercise(models.Model):
    """Grammar exercises for each topic."""
    EXERCISE_TYPES = [
        ('fill_blank', 'Fill in the Blank'),
        ('multiple_choice', 'Multiple Choice'),
        ('correct_mistake', 'Correct the Mistake'),
        ('sentence_building', 'Sentence Building'),
        ('matching', 'Matching'),
        ('translation', 'Translation'),
    ]
    
    topic = models.ForeignKey(GrammarTopic, on_delete=models.CASCADE, related_name='exercises')
    
    # Exercise Content
    exercise_type = models.CharField(max_length=20, choices=EXERCISE_TYPES)
    question_text = models.TextField()
    options = models.JSONField(null=True, blank=True)  # For multiple choice
    correct_answer = models.TextField()
    explanation = models.TextField()  # Why this is correct
    hint = models.TextField(blank=True)
    
    # Metadata
    difficulty = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)], default=1)
    order = models.IntegerField(default=0)
    points = models.IntegerField(default=10)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'grammar_exercises'
        verbose_name = 'Grammar Exercise'
        verbose_name_plural = 'Grammar Exercises'
        ordering = ['topic', 'order']
    
    def __str__(self):
        return f"{self.topic.title} - {self.exercise_type} #{self.order}"


class UserGrammarProgress(models.Model):
    """Track user progress for each grammar topic."""
    STATUS_CHOICES = [
        ('not_started', 'Not Started'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='grammar_progress')
    topic = models.ForeignKey(GrammarTopic, on_delete=models.CASCADE, related_name='user_progress')
    
    # Progress Tracking
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='not_started')
    exercises_completed = models.IntegerField(default=0)
    exercises_correct = models.IntegerField(default=0)
    
    # Test Results
    test_score = models.FloatField(null=True, blank=True)  # Final test score (percentage)
    test_attempts = models.IntegerField(default=0)
    best_test_score = models.FloatField(default=0.0)
    
    # Time Tracking
    time_spent_seconds = models.IntegerField(default=0)
    last_accessed = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Rewards
    xp_earned = models.IntegerField(default=0)
    coins_earned = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'user_grammar_progress'
        verbose_name = 'User Grammar Progress'
        verbose_name_plural = 'User Grammar Progress'
        unique_together = ['user', 'topic']
        indexes = [
            models.Index(fields=['user', 'status']),
            models.Index(fields=['user', 'topic']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.topic.title}"
    
    @property
    def completion_percentage(self):
        """Calculate completion percentage."""
        if self.exercises_completed == 0:
            return 0
        return (self.exercises_completed / self.topic.exercise_count) * 100
    
    @property
    def accuracy_percentage(self):
        """Calculate accuracy percentage."""
        if self.exercises_completed == 0:
            return 0
        return (self.exercises_correct / self.exercises_completed) * 100


class GrammarTestAttempt(models.Model):
    """Track test attempts for grammar topics."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='grammar_test_attempts')
    topic = models.ForeignKey(GrammarTopic, on_delete=models.CASCADE, related_name='test_attempts')
    
    # Test Details
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Results
    total_questions = models.IntegerField()
    correct_answers = models.IntegerField(default=0)
    score_percentage = models.FloatField(default=0.0)
    time_taken_seconds = models.IntegerField(default=0)
    
    # Answers Data
    answers = models.JSONField(default=list, blank=True)  # Store all answers
    
    # Performance Breakdown
    performance_breakdown = models.JSONField(default=dict, blank=True)  # By category
    
    # Status
    passed = models.BooleanField(default=False)  # True if score >= 70%
    
    # Rewards
    xp_earned = models.IntegerField(default=0)
    coins_earned = models.IntegerField(default=0)
    badge_earned = models.CharField(max_length=100, blank=True)
    
    class Meta:
        db_table = 'grammar_test_attempts'
        verbose_name = 'Grammar Test Attempt'
        verbose_name_plural = 'Grammar Test Attempts'
        ordering = ['-started_at']
        indexes = [
            models.Index(fields=['user', 'topic']),
            models.Index(fields=['-started_at']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.topic.title} - {self.score_percentage}%"
    
    def calculate_score(self):
        """Calculate test score and update status."""
        if self.total_questions > 0:
            self.score_percentage = (self.correct_answers / self.total_questions) * 100
            self.passed = self.score_percentage >= 70
        
        # Calculate rewards
        if self.passed:
            self.xp_earned = int(100 * (self.score_percentage / 100))
            self.coins_earned = int(50 * (self.score_percentage / 100))
            
            # Award badge for high scores
            if self.score_percentage >= 95:
                self.badge_earned = "Grammar Master"
            elif self.score_percentage >= 90:
                self.badge_earned = "Grammar Expert"
            elif self.score_percentage >= 80:
                self.badge_earned = "Grammar Achiever"


class GrammarChatSession(models.Model):
    """AI Grammar Assistant chat sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='grammar_chat_sessions')
    
    # Session Details
    session_id = models.UUIDField(default=uuid.uuid4, unique=True)
    topic = models.ForeignKey(GrammarTopic, on_delete=models.SET_NULL, null=True, blank=True)
    
    # Messages
    messages = models.JSONField(default=list, blank=True)  # Chat history
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'grammar_chat_sessions'
        verbose_name = 'Grammar Chat Session'
        verbose_name_plural = 'Grammar Chat Sessions'
        ordering = ['-updated_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.session_id}"


class GrammarUserStats(models.Model):
    """Overall grammar statistics for users."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='grammar_stats')
    
    # Overall Progress
    total_topics_completed = models.IntegerField(default=0)
    total_topics_in_progress = models.IntegerField(default=0)
    overall_progress_percentage = models.FloatField(default=0.0)
    
    # Level Progress
    a1_completed = models.IntegerField(default=0)
    a2_completed = models.IntegerField(default=0)
    b1_completed = models.IntegerField(default=0)
    b2_completed = models.IntegerField(default=0)
    c1_completed = models.IntegerField(default=0)
    c2_completed = models.IntegerField(default=0)
    
    # Performance
    average_score = models.FloatField(default=0.0)
    total_time_spent_minutes = models.IntegerField(default=0)
    current_streak_days = models.IntegerField(default=0)
    
    # Strengths and Weaknesses
    strengths = models.JSONField(default=list, blank=True)
    weaknesses = models.JSONField(default=list, blank=True)
    
    # Achievements
    total_xp_earned = models.IntegerField(default=0)
    total_coins_earned = models.IntegerField(default=0)
    badges_earned = models.JSONField(default=list, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'grammar_user_stats'
        verbose_name = 'Grammar User Stats'
        verbose_name_plural = 'Grammar User Stats'
    
    def __str__(self):
        return f"{self.user.email} Grammar Stats"
    
    def update_progress(self):
        """Update overall progress statistics."""
        from django.db.models import Count, Q, Avg
        
        # Get user's progress data
        progress_data = UserGrammarProgress.objects.filter(user=self.user).aggregate(
            total=Count('id'),
            completed=Count('id', filter=Q(status='completed')),
            in_progress=Count('id', filter=Q(status='in_progress')),
            avg_score=Avg('test_score')
        )
        
        total_topics = progress_data['total'] or 0
        if total_topics > 0:
            self.total_topics_completed = progress_data['completed'] or 0
            self.total_topics_in_progress = progress_data['in_progress'] or 0
            self.overall_progress_percentage = (self.total_topics_completed / total_topics) * 100
            self.average_score = progress_data['avg_score'] or 0.0
        
        # Update level-specific progress
        level_progress = UserGrammarProgress.objects.filter(
            user=self.user, 
            status='completed'
        ).values('topic__level').annotate(count=Count('id'))
        
        for level_data in level_progress:
            level = level_data['topic__level']
            count = level_data['count']
            setattr(self, f"{level.lower()}_completed", count)
        
        self.save()
