"""
Models for reading practice app with interactive articles.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import RegexValidator
import uuid

User = get_user_model()


class Article(models.Model):
    """
    Reading articles with interactive features.
    """
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    ARTICLE_TYPES = [
        ('news', 'News Article'),
        ('story', 'Short Story'),
        ('blog', 'Blog Post'),
        ('essay', 'Essay'),
        ('interview', 'Interview'),
        ('review', 'Review'),
        ('tutorial', 'Tutorial'),
        ('opinion', 'Opinion Piece'),
    ]
    
    title = models.CharField(max_length=300)
    subtitle = models.CharField(max_length=500, blank=True)
    
    # Content
    content = models.TextField()
    summary = models.TextField(blank=True)
    
    # Metadata
    level = models.CharField(max_length=2, choices=CEFR_LEVELS, db_index=True)
    article_type = models.CharField(max_length=20, choices=ARTICLE_TYPES)
    word_count = models.IntegerField(default=0)
    estimated_reading_time = models.IntegerField(help_text="Minutes")
    
    # Author and source
    author = models.CharField(max_length=200, blank=True)
    source = models.CharField(max_length=200, blank=True)
    original_url = models.URLField(blank=True)
    
    # Topics and tags
    topics = models.JSONField(default=list, blank=True)
    tags = models.JSONField(default=list, blank=True)
    
    # Multimedia
    cover_image = models.URLField(blank=True)
    audio_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True)
    
    # Interactive elements
    vocabulary_highlights = models.JSONField(default=list, blank=True)
    comprehension_questions = models.JSONField(default=list, blank=True)
    discussion_points = models.JSONField(default=list, blank=True)
    
    # Difficulty metrics
    difficulty_score = models.FloatField(default=0.0)
    avg_sentence_length = models.FloatField(default=0.0)
    complex_words_ratio = models.FloatField(default=0.0)
    
    # Statistics
    view_count = models.IntegerField(default=0)
    read_count = models.IntegerField(default=0)
    completion_rate = models.FloatField(default=0.0)
    average_rating = models.FloatField(default=0.0)
    
    # Status
    is_published = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    is_premium = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    published_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'reading_articles'
        verbose_name = 'Article'
        verbose_name_plural = 'Articles'
        indexes = [
            models.Index(fields=['level']),
            models.Index(fields=['article_type']),
            models.Index(fields=['is_published']),
            models.Index(fields=['is_featured']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-published_at', '-created_at']
    
    def __str__(self):
        return self.title
    
    def calculate_reading_metrics(self):
        """Calculate reading difficulty metrics."""
        words = self.content.split()
        self.word_count = len(words)
        
        # Calculate estimated reading time (average 200 words per minute)
        self.estimated_reading_time = max(1, self.word_count // 200)
        
        # Calculate average sentence length
        sentences = self.content.split('.')
        if sentences:
            self.avg_sentence_length = self.word_count / len(sentences)
        
        # Calculate complex words ratio (words > 6 characters)
        complex_words = [word for word in words if len(word) > 6]
        self.complex_words_ratio = len(complex_words) / len(words) if words else 0
        
        # Calculate difficulty score
        self.difficulty_score = (
            self.avg_sentence_length * 2 +
            self.complex_words_ratio * 50 +
            {'A1': 10, 'A2': 20, 'B1': 30, 'B2': 40, 'C1': 50, 'C2': 60}[self.level]
        )
        
        self.save(update_fields=[
            'word_count', 'estimated_reading_time', 'avg_sentence_length',
            'complex_words_ratio', 'difficulty_score'
        ])


class UserReadingProgress(models.Model):
    """
    Track user's reading progress for articles.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reading_progress')
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='user_progress')
    
    # Reading progress
    words_read = models.IntegerField(default=0)
    percentage_read = models.FloatField(default=0.0)
    current_position = models.IntegerField(default=0)  # Character position
    
    # Timing
    started_at = models.DateTimeField(auto_now_add=True)
    last_read_at = models.DateTimeField(auto_now=True)
    total_reading_time = models.IntegerField(default=0)  # Seconds
    reading_speed_wpm = models.FloatField(default=0.0)
    
    # Status
    is_completed = models.BooleanField(default=False)
    is_bookmarked = models.BooleanField(default=False)
    user_rating = models.IntegerField(null=True, blank=True)
    user_notes = models.TextField(blank=True)
    
    # Comprehension
    comprehension_score = models.IntegerField(null=True, blank=True)
    quiz_completed = models.BooleanField(default=False)
    
    class Meta:
        db_table = 'user_reading_progress'
        verbose_name = 'User Reading Progress'
        verbose_name_plural = 'User Reading Progress'
        unique_together = ['user', 'article']
        indexes = [
            models.Index(fields=['user', 'last_read_at']),
            models.Index(fields=['user', 'is_completed']),
            models.Index(fields=['article']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.article.title}"
    
    def update_progress(self, words_read, reading_time_seconds):
        """Update reading progress."""
        self.words_read += words_read
        self.total_reading_time += reading_time_seconds
        
        # Calculate percentage read
        if self.article.word_count > 0:
            self.percentage_read = min(100, (self.words_read / self.article.word_count) * 100)
        
        # Calculate reading speed (words per minute)
        if self.total_reading_time > 0:
            self.reading_speed_wpm = (self.words_read / self.total_reading_time) * 60
        
        # Check if completed
        if self.percentage_read >= 90:
            self.is_completed = True
        
        self.save()


class VocabularyHighlight(models.Model):
    """
    Vocabulary highlights in articles.
    """
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='vocabulary_items')
    word = models.CharField(max_length=100)
    definition = models.TextField()
    pronunciation = models.CharField(max_length=200, blank=True)
    
    # Position in article
    start_position = models.IntegerField()
    end_position = models.IntegerField()
    context = models.TextField(blank=True)
    
    # Learning aids
    example_sentence = models.TextField(blank=True)
    synonyms = models.JSONField(default=list, blank=True)
    related_words = models.JSONField(default=list, blank=True)
    
    # Difficulty
    difficulty_level = models.CharField(max_length=2, choices=Article.CEFR_LEVELS)
    frequency_rank = models.IntegerField(null=True, blank=True)
    
    # User interactions
    click_count = models.IntegerField(default=0)
    save_count = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'vocabulary_highlights'
        verbose_name = 'Vocabulary Highlight'
        verbose_name_plural = 'Vocabulary Highlights'
        indexes = [
            models.Index(fields=['article', 'start_position']),
            models.Index(fields=['word']),
            models.Index(fields=['difficulty_level']),
        ]
    
    def __str__(self):
        return f"{self.article.title} - {self.word}"


class ComprehensionQuestion(models.Model):
    """
    Comprehension questions for articles.
    """
    QUESTION_TYPES = [
        ('multiple_choice', 'Multiple Choice'),
        ('true_false', 'True/False'),
        ('short_answer', 'Short Answer'),
        ('essay', 'Essay'),
        ('fill_blank', 'Fill in the Blank'),
    ]
    
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='questions')
    question_text = models.TextField()
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES)
    
    # Options for multiple choice
    options = models.JSONField(default=list, blank=True)
    correct_answer = models.TextField()
    explanation = models.TextField(blank=True)
    
    # Difficulty and position
    difficulty = models.IntegerField(default=3, help_text="1-10")
    position = models.IntegerField(default=0)
    
    # Metadata
    points = models.IntegerField(default=10)
    time_limit_seconds = models.IntegerField(null=True, blank=True)
    
    class Meta:
        db_table = 'comprehension_questions'
        verbose_name = 'Comprehension Question'
        verbose_name_plural = 'Comprehension Questions'
        indexes = [
            models.Index(fields=['article', 'position']),
            models.Index(fields=['question_type']),
            models.Index(fields=['difficulty']),
        ]
    
    def __str__(self):
        return f"{self.article.title} - Q{self.position}"


class UserQuestionAnswer(models.Model):
    """
    User's answers to comprehension questions.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='question_answers')
    question = models.ForeignKey(ComprehensionQuestion, on_delete=models.CASCADE, related_name='user_answers')
    
    # Answer
    user_answer = models.TextField()
    is_correct = models.BooleanField(default=False)
    points_earned = models.IntegerField(default=0)
    
    # Timing
    answered_at = models.DateTimeField(auto_now_add=True)
    time_taken_seconds = models.IntegerField(null=True, blank=True)
    
    # Attempts
    attempt_number = models.IntegerField(default=1)
    hints_used = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'user_question_answers'
        verbose_name = 'User Question Answer'
        verbose_name_plural = 'User Question Answers'
        unique_together = ['user', 'question']
        indexes = [
            models.Index(fields=['user', 'answered_at']),
            models.Index(fields=['question']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.question.question_text[:50]}"


class ReadingChallenge(models.Model):
    """
    Reading challenges and competitions.
    """
    CHALLENGE_TYPES = [
        ('daily', 'Daily Reading'),
        ('weekly', 'Weekly Challenge'),
        ('monthly', 'Monthly Challenge'),
        ('speed', 'Speed Reading'),
        ('comprehension', 'Comprehension Master'),
        ('vocabulary', 'Vocabulary Builder'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    challenge_type = models.CharField(max_length=20, choices=CHALLENGE_TYPES)
    
    # Requirements
    min_level = models.CharField(max_length=2, choices=Article.CEFR_LEVELS, default='A1')
    max_level = models.CharField(max_length=2, choices=Article.CEFR_LEVELS, default='C2')
    
    # Challenge details
    target_words = models.IntegerField(default=0)
    target_articles = models.IntegerField(default=0)
    target_time_minutes = models.IntegerField(default=0)
    requirements = models.JSONField(default=dict, blank=True)
    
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
        db_table = 'reading_challenges'
        verbose_name = 'Reading Challenge'
        verbose_name_plural = 'Reading Challenges'
        indexes = [
            models.Index(fields=['challenge_type']),
            models.Index(fields=['is_active']),
            models.Index(fields=['start_date', 'end_date']),
        ]
    
    def __str__(self):
        return self.title


class UserReadingChallenge(models.Model):
    """
    User participation in reading challenges.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reading_challenges')
    challenge = models.ForeignKey(ReadingChallenge, on_delete=models.CASCADE, related_name='participants')
    
    # Progress
    words_read = models.IntegerField(default=0)
    articles_read = models.IntegerField(default=0)
    time_spent_minutes = models.IntegerField(default=0)
    progress_data = models.JSONField(default=dict, blank=True)
    
    # Results
    score = models.IntegerField(default=0)
    rank = models.IntegerField(null=True, blank=True)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Rewards
    coins_earned = models.IntegerField(default=0)
    xp_earned = models.IntegerField(default=0)
    badge_earned = models.CharField(max_length=100, blank=True)
    
    # Timestamps
    joined_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_reading_challenges'
        verbose_name = 'User Reading Challenge'
        verbose_name_plural = 'User Reading Challenges'
        unique_together = ['user', 'challenge']
        indexes = [
            models.Index(fields=['user', 'challenge']),
            models.Index(fields=['challenge', 'score']),
        ]


class ReadingGoal(models.Model):
    """
    User reading goals.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reading_goals')
    
    goal_type = models.CharField(
        max_length=50,
        choices=[
            ('daily_words', 'Daily Words'),
            ('weekly_articles', 'Weekly Articles'),
            ('monthly_books', 'Monthly Books'),
            ('speed', 'Reading Speed'),
            ('comprehension', 'Comprehension Score'),
            ('vocabulary', 'Vocabulary Building'),
            ('streak', 'Reading Streak'),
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
        db_table = 'reading_goals'
        verbose_name = 'Reading Goal'
        verbose_name_plural = 'Reading Goals'
        indexes = [
            models.Index(fields=['user', 'is_active']),
            models.Index(fields=['goal_type']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.goal_type}"


class ReadingStats(models.Model):
    """
    Daily reading statistics for users.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reading_stats')
    date = models.DateField()
    
    # Reading metrics
    articles_read = models.IntegerField(default=0)
    words_read = models.IntegerField(default=0)
    time_spent_minutes = models.IntegerField(default=0)
    average_speed_wpm = models.FloatField(default=0.0)
    
    # Comprehension
    questions_answered = models.IntegerField(default=0)
    correct_answers = models.IntegerField(default=0)
    accuracy_rate = models.FloatField(default=0.0)
    
    # Vocabulary
    new_words_learned = models.IntegerField(default=0)
    vocabulary_highlights_viewed = models.IntegerField(default=0)
    
    # Progress indicators
    reading_streak = models.IntegerField(default=0)
    improvement_rate = models.FloatField(default=0.0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'reading_stats'
        verbose_name = 'Reading Stats'
        verbose_name_plural = 'Reading Stats'
        unique_together = ['user', 'date']
        indexes = [
            models.Index(fields=['user', 'date']),
        ]
