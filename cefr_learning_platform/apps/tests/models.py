"""
Models for test center with CEFR assessments.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
import uuid

User = get_user_model()

class Assessment(models.Model):
    """Main assessment model for CEFR tests."""
    ASSESSMENT_TYPES = [
        ('placement', 'Placement Test'),
        ('diagnostic', 'Diagnostic Test'),
        ('progress', 'Progress Test'),
        ('mock_exam', 'Mock Exam'),
        ('skill_test', 'Skill Test'),
    ]
    
    SKILLS = [
        ('reading', 'Reading'),
        ('writing', 'Writing'),
        ('listening', 'Listening'),
        ('speaking', 'Speaking'),
        ('grammar', 'Grammar'),
        ('vocabulary', 'Vocabulary'),
        ('comprehensive', 'Comprehensive'),
    ]
    
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    title = models.CharField(max_length=300)
    description = models.TextField()
    assessment_type = models.CharField(max_length=20, choices=ASSESSMENT_TYPES)
    skill = models.CharField(max_length=20, choices=SKILLS)
    
    # Level information
    target_level = models.CharField(max_length=2, choices=CEFR_LEVELS, blank=True)
    min_level = models.CharField(max_length=2, choices=CEFR_LEVELS, blank=True)
    max_level = models.CharField(max_length=2, choices=CEFR_LEVELS, blank=True)
    
    # Test configuration
    duration_minutes = models.IntegerField()
    total_questions = models.IntegerField(default=0)
    passing_score = models.IntegerField(default=70)
    max_attempts = models.IntegerField(default=3)
    
    # Scoring
    total_points = models.IntegerField(default=100)
    adaptive_mode = models.BooleanField(default=False)
    randomize_questions = models.BooleanField(default=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_published = models.BooleanField(default=False)
    
    # Metadata
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'assessments'
        verbose_name = 'Assessment'
        verbose_name_plural = 'Assessments'
        indexes = [
            models.Index(fields=['assessment_type']),
            models.Index(fields=['skill']),
            models.Index(fields=['target_level']),
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return self.title


class Question(models.Model):
    """Questions for assessments."""
    QUESTION_TYPES = [
        ('multiple_choice', 'Multiple Choice'),
        ('true_false', 'True/False'),
        ('fill_blank', 'Fill in the Blank'),
        ('short_answer', 'Short Answer'),
        ('essay', 'Essay'),
        ('matching', 'Matching'),
        ('ordering', 'Ordering'),
        ('listening', 'Listening'),
        ('speaking', 'Speaking'),
        ('reading', 'Reading Comprehension'),
    ]
    
    assessment = models.ForeignKey(Assessment, on_delete=models.CASCADE, related_name='questions')
    question_text = models.TextField()
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES)
    
    # Question content
    instructions = models.TextField(blank=True)
    passage = models.TextField(blank=True)  # For reading comprehension
    audio_url = models.URLField(blank=True)  # For listening
    image_url = models.URLField(blank=True)  # For visual questions
    
    # Options for multiple choice
    options = models.JSONField(default=list, blank=True)
    correct_answer = models.TextField()
    
    # Scoring
    points = models.IntegerField(default=1)
    difficulty = models.IntegerField(default=3, help_text="1-10")
    
    # Metadata
    explanation = models.TextField(blank=True)
    hints = models.JSONField(default=list, blank=True)
    
    # Position
    order = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'questions'
        verbose_name = 'Question'
        verbose_name_plural = 'Questions'
        indexes = [
            models.Index(fields=['assessment', 'order']),
            models.Index(fields=['question_type']),
            models.Index(fields=['difficulty']),
        ]
        ordering = ['assessment', 'order']
    
    def __str__(self):
        return f"{self.assessment.title} - Q{self.order}"


class UserAssessment(models.Model):
    """User's assessment attempts."""
    STATUS_CHOICES = [
        ('not_started', 'Not Started'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('abandoned', 'Abandoned'),
        ('expired', 'Expired'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='assessments')
    assessment = models.ForeignKey(Assessment, on_delete=models.CASCADE, related_name='user_assessments')
    
    # Attempt tracking
    attempt_number = models.IntegerField(default=1)
    session_id = models.UUIDField(default=uuid.uuid4, unique=True)
    
    # Timing
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    time_limit_expires_at = models.DateTimeField(null=True, blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='not_started')
    
    # Results
    score = models.IntegerField(null=True, blank=True)
    percentage = models.FloatField(null=True, blank=True)
    passed = models.BooleanField(null=True, blank=True)
    
    # CEFR Level Assessment
    recommended_level = models.CharField(max_length=2, blank=True)
    confidence_score = models.FloatField(null=True, blank=True)
    
    # Detailed scores
    skill_scores = models.JSONField(default=dict, blank=True)
    section_scores = models.JSONField(default=dict, blank=True)
    
    # Feedback
    feedback = models.TextField(blank=True)
    recommendations = models.JSONField(default=list, blank=True)
    
    class Meta:
        db_table = 'user_assessments'
        verbose_name = 'User Assessment'
        verbose_name_plural = 'User Assessments'
        unique_together = ['user', 'assessment', 'attempt_number']
        indexes = [
            models.Index(fields=['user', 'started_at']),
            models.Index(fields=['assessment']),
            models.Index(fields=['status']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.assessment.title} (Attempt {self.attempt_number})"


class UserAnswer(models.Model):
    """User's answers to questions."""
    user_assessment = models.ForeignKey(UserAssessment, on_delete=models.CASCADE, related_name='answers')
    question = models.ForeignKey(Question, on_delete=models.CASCADE, related_name='user_answers')
    
    # Answer data
    user_answer = models.TextField()
    is_correct = models.BooleanField(null=True, blank=True)
    points_earned = models.IntegerField(default=0)
    
    # Timing
    answered_at = models.DateTimeField(auto_now_add=True)
    time_taken_seconds = models.IntegerField(null=True, blank=True)
    
    # Additional data
    confidence = models.IntegerField(null=True, blank=True, help_text="1-5")
    hints_used = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'user_answers'
        verbose_name = 'User Answer'
        verbose_name_plural = 'User Answers'
        unique_together = ['user_assessment', 'question']
        indexes = [
            models.Index(fields=['user_assessment', 'answered_at']),
            models.Index(fields=['question']),
        ]
    
    def __str__(self):
        return f"{self.user_assessment.user.email} - {self.question.question_text[:50]}"


class AssessmentAnalytics(models.Model):
    """Analytics for assessments."""
    assessment = models.ForeignKey(Assessment, on_delete=models.CASCADE, related_name='analytics')
    date = models.DateField()
    
    # Usage statistics
    total_attempts = models.IntegerField(default=0)
    completed_attempts = models.IntegerField(default=0)
    average_score = models.FloatField(default=0.0)
    average_time_minutes = models.FloatField(default=0.0)
    
    # Performance by level
    level_performance = models.JSONField(default=dict, blank=True)
    
    # Question analytics
    question_difficulty = models.JSONField(default=dict, blank=True)
    common_mistakes = models.JSONField(default=list, blank=True)
    
    class Meta:
        db_table = 'assessment_analytics'
        verbose_name = 'Assessment Analytics'
        verbose_name_plural = 'Assessment Analytics'
        unique_together = ['assessment', 'date']
        indexes = [
            models.Index(fields=['assessment', 'date']),
        ]


class StudyRecommendation(models.Model):
    """Personalized study recommendations based on assessment results."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='study_recommendations')
    user_assessment = models.ForeignKey(UserAssessment, on_delete=models.CASCADE, related_name='study_recommendations')
    
    # Recommendation content
    recommendation_type = models.CharField(
        max_length=50,
        choices=[
            ('lesson', 'Lesson'),
            ('exercise', 'Exercise'),
            ('vocabulary', 'Vocabulary'),
            ('grammar', 'Grammar'),
            ('reading', 'Reading'),
            ('writing', 'Writing'),
            ('speaking', 'Speaking'),
            ('listening', 'Listening'),
        ]
    )
    
    title = models.CharField(max_length=300)
    description = models.TextField()
    priority = models.IntegerField(default=1, help_text="1-10")
    
    # Target content
    target_skill = models.CharField(max_length=20, blank=True)
    target_level = models.CharField(max_length=2, blank=True)
    content_url = models.URLField(blank=True)
    
    # Status
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'study_recommendations'
        verbose_name = 'Study Recommendation'
        verbose_name_plural = 'Study Recommendations'
        indexes = [
            models.Index(fields=['user', 'priority']),
            models.Index(fields=['user_assessment']),
            models.Index(fields=['recommendation_type']),
        ]
        ordering = ['priority', '-created_at']