"""
Models for listening practice module.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Podcast(models.Model):
    """Podcast model for listening content."""
    LEVEL_CHOICES = [
        ('A1', 'A1 Beginner'),
        ('A2', 'A2 Elementary'),
        ('B1', 'B1 Intermediate'),
        ('B2', 'B2 Upper-Intermediate'),
        ('C1', 'C1 Advanced'),
        ('C2', 'C2 Proficiency'),
    ]
    
    TOPIC_CHOICES = [
        ('daily_life', 'Daily Life'),
        ('business', 'Business'),
        ('technology', 'Technology'),
        ('education', 'Education'),
        ('entertainment', 'Entertainment'),
        ('news', 'News & Current Affairs'),
        ('culture', 'Culture & Society'),
        ('science', 'Science & Nature'),
        ('health', 'Health & Wellness'),
        ('travel', 'Travel & Tourism'),
        ('sports', 'Sports'),
        ('food', 'Food & Cooking'),
        ('history', 'History'),
        ('literature', 'Literature & Arts'),
        ('comedy', 'Comedy'),
    ]
    
    # Basic Information
    title = models.CharField(max_length=200)
    description = models.TextField()
    host = models.CharField(max_length=100)
    
    # Content
    audio_file = models.FileField(upload_to='podcasts/')
    transcript = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='podcast_covers/')
    
    # Metadata
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    topic = models.CharField(max_length=50, choices=TOPIC_CHOICES)
    duration_seconds = models.IntegerField()
    episode_number = models.IntegerField(null=True, blank=True)
    season_number = models.IntegerField(null=True, blank=True)
    
    # Language and accent
    accent = models.CharField(
        max_length=20,
        choices=[
            ('american', 'American'),
            ('british', 'British'),
            ('australian', 'Australian'),
            ('irish', 'Irish'),
            ('indian', 'Indian'),
            ('south_african', 'South African'),
            ('canadian', 'Canadian'),
            ('scottish', 'Scottish'),
        ],
        default='american'
    )
    
    # Statistics
    play_count = models.IntegerField(default=0)
    download_count = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0)
    rating_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    has_transcript = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'podcasts'
        verbose_name = 'Podcast'
        verbose_name_plural = 'Podcasts'
        indexes = [
            models.Index(fields=['level', 'topic'], name='podcast_level_topic_idx'),
            models.Index(fields=['is_active', 'is_featured'], name='podcast_active_featured_idx'),
            models.Index(fields=['average_rating'], name='podcast_average_rating_idx'),
            models.Index(fields=['created_at'], name='podcast_created_at_idx'),
            models.Index(fields=['accent'], name='podcast_accent_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - Episode {self.episode_number}"
    
    def get_duration_display(self):
        """Get formatted duration."""
        if self.duration_seconds:
            hours = self.duration_seconds // 3600
            minutes = (self.duration_seconds % 3600) // 60
            if hours > 0:
                return f"{hours}h {minutes}m"
            else:
                return f"{minutes}m"
        return "N/A"
    
    def update_rating(self):
        """Update average rating."""
        if self.rating_count > 0:
            ratings = PodcastRating.objects.filter(podcast=self)
            total = ratings.aggregate(total=models.Sum('rating'))['total'] or 0
            self.average_rating = total / self.rating_count
            self.save(update_fields=['average_rating'])


class PodcastRating(models.Model):
    """User ratings for podcasts."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='podcast_ratings')
    podcast = models.ForeignKey(Podcast, on_delete=models.CASCADE, related_name='ratings')
    
    rating = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    review = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'podcast_ratings'
        verbose_name = 'Podcast Rating'
        verbose_name_plural = 'Podcast Ratings'
        unique_together = ('user', 'podcast')
        indexes = [
            models.Index(['podcast', 'rating'],name='podcast_rating_idx'),
            models.Index(['created_at'],name='podcast_rating_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.podcast.title} - {self.rating} stars"


class ListeningSession(models.Model):
    """Track user listening sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='listening_sessions')
    podcast = models.ForeignKey(Podcast, on_delete=models.CASCADE, related_name='listening_sessions')
    
    # Session details
    start_time = models.DateTimeField()
    end_time = models.DateTimeField(null=True, blank=True)
    duration_seconds = models.IntegerField(default=0)
    completion_percentage = models.FloatField(default=0)
    
    # Playback settings
    playback_speed = models.FloatField(default=1.0)
    volume_level = models.FloatField(default=1.0)
    
    # Progress tracking
    last_position = models.FloatField(default=0)  # seconds
    is_completed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'listening_sessions'
        verbose_name = 'Listening Session'
        verbose_name_plural = 'Listening Sessions'
        indexes = [
            models.Index(['user', 'created_at'],name='listen_session_user_idx'),
            models.Index(['podcast', 'created_at'],name='listen_session_podcast_idx'),
            models.Index(['is_completed'],name='listen_session_completed_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.podcast.title} - {self.duration_seconds}s"
    
    def end_session(self):
        """End the listening session."""
        self.end_time = timezone.now()
        if self.start_time:
            self.duration_seconds = int((self.end_time - self.start_time).total_seconds())
        
        # Calculate completion percentage
        if self.podcast.duration_seconds > 0:
            self.completion_percentage = (self.last_position / self.podcast.duration_seconds) * 100
        
        if self.completion_percentage >= 90:
            self.is_completed = True
        
        self.save(update_fields=['end_time', 'duration_seconds', 'completion_percentage', 'is_completed'])


class DictationExercise(models.Model):
    """Dictation exercises for listening practice."""
    LEVEL_CHOICES = Podcast.LEVEL_CHOICES
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Content
    audio_file = models.FileField(upload_to='dictation/')
    correct_text = models.TextField()
    
    # Metadata
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    difficulty = models.CharField(
        max_length=20,
        choices=[
            ('easy', 'Easy'),
            ('medium', 'Medium'),
            ('hard', 'Hard'),
        ],
        default='medium'
    )
    
    # Exercise settings
    max_replays = models.IntegerField(default=3)
    time_limit_seconds = models.IntegerField(null=True, blank=True)
    word_count = models.IntegerField(default=0)
    
    # Statistics
    average_score = models.FloatField(default=0)
    attempts_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'dictation_exercises'
        verbose_name = 'Dictation Exercise'
        verbose_name_plural = 'Dictation Exercises'
        indexes = [
            models.Index(['level', 'difficulty'],name='dictation_level_difficulty_idx'),
            models.Index(['is_active'],name='dictation_is_active_idx'),
            models.Index(['average_score'],name='dictation_average_score_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.level})"
    
    def update_average_score(self):
        """Update average score."""
        attempts = DictationAttempt.objects.filter(exercise=self)
        if attempts.exists():
            avg_score = attempts.aggregate(avg=models.Avg('accuracy_score'))['avg']
            self.average_score = avg_score or 0
            self.save(update_fields=['average_score'])


class DictationAttempt(models.Model):
    """User attempts at dictation exercises."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='dictation_attempts')
    exercise = models.ForeignKey(DictationExercise, on_delete=models.CASCADE, related_name='attempts')
    
    # Attempt details
    user_text = models.TextField()
    accuracy_score = models.FloatField(default=0)
    word_accuracy = models.FloatField(default=0)
    spelling_errors = models.IntegerField(default=0)
    
    # Performance metrics
    time_taken_seconds = models.IntegerField()
    replays_used = models.IntegerField(default=0)
    
    # Results
    is_correct = models.BooleanField(default=False)
    feedback = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'dictation_attempts'
        verbose_name = 'Dictation Attempt'
        verbose_name_plural = 'Dictation Attempts'
        indexes = [
            models.Index(['user', 'created_at'],name='dict_attempt_user_idx'),
            models.Index(['exercise', 'created_at'],name='dict_attempt_exercise_idx'),
            models.Index(['accuracy_score'],name='dict_attempt_accuracy_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.exercise.title} - {self.accuracy_score}%"
    
    def calculate_accuracy(self):
        """Calculate accuracy score."""
        correct_words = self.exercise.correct_text.split()
        user_words = self.user_text.split()
        
        if not correct_words:
            self.accuracy_score = 0
            return
        
        # Simple word-by-word comparison
        correct_count = 0
        for i, word in enumerate(user_words):
            if i < len(correct_words) and word.lower() == correct_words[i].lower():
                correct_count += 1
        
        self.word_accuracy = (correct_count / len(correct_words)) * 100
        self.accuracy_score = self.word_accuracy
        self.is_correct = self.accuracy_score >= 90
        
        # Generate feedback
        self.feedback = {
            'correct_words': correct_count,
            'total_words': len(correct_words),
            'word_accuracy': self.word_accuracy,
            'spelling_errors': self.spelling_errors
        }
        
        self.save(update_fields=['accuracy_score', 'word_accuracy', 'is_correct', 'feedback'])


class AccentTraining(models.Model):
    """Accent training materials."""
    ACCENT_CHOICES = [
        ('american', 'American'),
        ('british', 'British'),
        ('australian', 'Australian'),
        ('irish', 'Irish'),
        ('indian', 'Indian'),
        ('south_african', 'South African'),
        ('canadian', 'Canadian'),
        ('scottish', 'Scottish'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Content
    sentence = models.TextField()
    audio_files = models.JSONField(default=dict)  # accent -> file path
    
    # Metadata
    level = models.CharField(max_length=2, choices=Podcast.LEVEL_CHOICES)
    category = models.CharField(
        max_length=50,
        choices=[
            ('basic', 'Basic Phrases'),
            ('business', 'Business English'),
            ('casual', 'Casual Conversation'),
            ('formal', 'Formal Speech'),
            ('technical', 'Technical Terms'),
        ],
        default='basic'
    )
    
    # Statistics
    usage_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'accent_training'
        verbose_name = 'Accent Training'
        verbose_name_plural = 'Accent Training'
        indexes = [
            models.Index(['level', 'category'],name='accent_train_lvl_cat_idx'),
            models.Index(['is_active'],name='accent_train_active_idx'),
            models.Index(['usage_count'],name='accent_train_usage_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.level})"
    
    def increment_usage(self):
        """Increment usage count."""
        self.usage_count += 1
        self.save(update_fields=['usage_count'])


class AccentQuiz(models.Model):
    """Accent identification quizzes."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='accent_quizzes')
    training = models.ForeignKey(AccentTraining, on_delete=models.CASCADE, related_name='quizzes')
    
    # Quiz details
    played_accent = models.CharField(max_length=20, choices=AccentTraining.ACCENT_CHOICES)
    user_guess = models.CharField(max_length=20, choices=AccentTraining.ACCENT_CHOICES)
    is_correct = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'accent_quizzes'
        verbose_name = 'Accent Quiz'
        verbose_name_plural = 'Accent Quizzes'
        indexes = [
            models.Index(['user', 'created_at'],name='accent_quiz_user_idx'),
            models.Index(['training', 'created_at'],name='accent_quiz_training_idx'),
            models.Index(['is_correct'],name='accent_quiz_correct_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.training.title} - {self.played_accent}"


class ListeningComprehension(models.Model):
    """Listening comprehension tests."""
    LEVEL_CHOICES = Podcast.LEVEL_CHOICES
    TEST_TYPES = [
        ('conversation', 'Conversation'),
        ('lecture', 'Lecture'),
        ('news', 'News Report'),
        ('interview', 'Interview'),
        ('announcement', 'Announcement'),
        ('story', 'Story'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Content
    audio_file = models.FileField(upload_to='comprehension/')
    transcript = models.TextField(blank=True)
    
    # Metadata
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    test_type = models.CharField(max_length=20, choices=TEST_TYPES)
    duration_seconds = models.IntegerField()
    
    # Test settings
    max_plays = models.IntegerField(default=1)
    time_limit_minutes = models.IntegerField(null=True, blank=True)
    question_count = models.IntegerField(default=5)
    
    # Statistics
    average_score = models.FloatField(default=0)
    attempts_count = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'listening_comprehension'
        verbose_name = 'Listening Comprehension'
        verbose_name_plural = 'Listening Comprehension'
        indexes = [
            models.Index(['level', 'test_type'],name='comp_level_test_type_idx'),
            models.Index(['is_active'],name='comp_is_active_idx'),
            models.Index(['average_score'],name='comp_average_score_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.level})"
    
    def update_average_score(self):
        """Update average score."""
        attempts = ComprehensionAttempt.objects.filter(test=self)
        if attempts.exists():
            avg_score = attempts.aggregate(avg=models.Avg('score'))['avg']
            self.average_score = avg_score or 0
            self.save(update_fields=['average_score'])


class ComprehensionQuestion(models.Model):
    """Questions for comprehension tests."""
    QUESTION_TYPES = [
        ('multiple_choice', 'Multiple Choice'),
        ('true_false', 'True/False'),
        ('short_answer', 'Short Answer'),
        ('fill_blank', 'Fill in the Blank'),
    ]
    
    test = models.ForeignKey(ListeningComprehension, on_delete=models.CASCADE, related_name='questions')
    
    # Question details
    question_text = models.TextField()
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES)
    
    # Options (for multiple choice)
    options = models.JSONField(default=list, blank=True)
    correct_answer = models.CharField(max_length=500)
    
    # Metadata
    question_number = models.IntegerField()
    points = models.IntegerField(default=1)
    
    class Meta:
        db_table = 'listening_comprehension_questions'
        verbose_name = 'Comprehension Question'
        verbose_name_plural = 'Comprehension Questions'
        indexes = [
            models.Index(['test', 'question_number'],name='comp_question_test_idx'),
            models.Index(['question_type'],name='comp_question_type_idx'),
        ]
        ordering = ['test', 'question_number']
    
    def __str__(self):
        return f"{self.test.title} - Question {self.question_number}"


class ComprehensionAttempt(models.Model):
    """User attempts at comprehension tests."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comprehension_attempts')
    test = models.ForeignKey(ListeningComprehension, on_delete=models.CASCADE, related_name='attempts')
    
    # Attempt details
    score = models.FloatField(default=0)
    max_score = models.FloatField(default=0)
    percentage = models.FloatField(default=0)
    
    # Performance metrics
    time_taken_minutes = models.IntegerField()
    questions_answered = models.IntegerField(default=0)
    correct_answers = models.IntegerField(default=0)
    
    # Results
    answers = models.JSONField(default=dict, blank=True)
    feedback = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    started_at = models.DateTimeField()
    completed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'comprehension_attempts'
        verbose_name = 'Comprehension Attempt'
        verbose_name_plural = 'Comprehension Attempts'
        indexes = [
            models.Index(['user', 'created_at'],name='comp_attempt_user_idx'),
            models.Index(['test', 'created_at'],name='comp_attempt_test_idx'),
            models.Index(['score'],name='comp_attempt_score_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.test.title} - {self.score}%"
    
    def calculate_score(self):
        """Calculate test score."""
        questions = self.test.questions.all()
        total_points = sum(q.points for q in questions)
        correct_points = 0
        
        for question in questions:
            user_answer = self.answers.get(str(question.id))
            if user_answer and user_answer == question.correct_answer:
                correct_points += question.points
        
        self.max_score = total_points
        self.score = correct_points
        self.percentage = (correct_points / total_points * 100) if total_points > 0 else 0
        self.correct_answers = len([q for q in questions if self.answers.get(str(q.id)) == q.correct_answer])
        self.questions_answered = len([q for q in questions if self.answers.get(str(q.id))])
        
        self.save(update_fields=['max_score', 'score', 'percentage', 'correct_answers', 'questions_answered'])


class VocabularyFromListening(models.Model):
    """Vocabulary learned from listening materials."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='listening_vocabulary')
    
    # Source information
    source_type = models.CharField(
        max_length=20,
        choices=[
            ('podcast', 'Podcast'),
            ('dictation', 'Dictation'),
            ('comprehension', 'Comprehension'),
        ]
    )
    source_id = models.IntegerField()
    
    # Word information
    word = models.CharField(max_length=100)
    definition = models.TextField()
    pronunciation = models.CharField(max_length=200, blank=True)
    example_sentence = models.TextField()
    
    # Context
    timestamp_seconds = models.FloatField(null=True, blank=True)
    context = models.TextField(blank=True)
    
    # Learning tracking
    mastery_level = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    last_reviewed = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'listening_vocabulary'
        verbose_name = 'Listening Vocabulary'
        verbose_name_plural = 'Listening Vocabulary'
        indexes = [
            models.Index(['user', 'word'],name='vocabulary_user_word_idx'),
            models.Index(['source_type', 'source_id'],name='vocabulary_source_idx'),
            models.Index(['mastery_level'],name='vocabulary_mastery_idx'),
            models.Index(['created_at'],name='vocabulary_created_idx'),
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


class ListeningProgress(models.Model):
    """Track user's overall listening progress."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='listening_progress')
    
    # Statistics
    total_listening_time = models.IntegerField(default=0)  # minutes
    podcasts_completed = models.IntegerField(default=0)
    dictation_attempts = models.IntegerField(default=0)
    comprehension_tests = models.IntegerField(default=0)
    
    # Performance metrics
    average_dictation_score = models.FloatField(default=0)
    average_comprehension_score = models.FloatField(default=0)
    accent_identification_accuracy = models.FloatField(default=0)
    
    # Streak tracking
    current_streak_days = models.IntegerField(default=0)
    longest_streak_days = models.IntegerField(default=0)
    last_practice_date = models.DateField(null=True, blank=True)
    
    # Level tracking
    current_level = models.CharField(max_length=2, choices=Podcast.LEVEL_CHOICES, default='A1')
    level_progress = models.FloatField(default=0.0)  # 0-100
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'listening_progress'
        verbose_name = 'Listening Progress'
        verbose_name_plural = 'Listening Progress'
        indexes = [
            models.Index(['current_streak_days'],name='progress_streak_idx'),
            models.Index(['current_level'],name='progress_level_idx'),
            models.Index(['last_practice_date'],name='progress_last_practice_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} Progress"
    
    def update_streak(self):
        """Update practice streak."""
        today = timezone.now().date()
        
        if self.last_practice_date == today - timezone.timedelta(days=1):
            self.current_streak_days += 1
            self.longest_streak_days = max(self.longest_streak_days, self.current_streak_days)
        elif self.last_practice_date < today - timezone.timedelta(days=1):
            self.current_streak_days = 1
        
        self.last_practice_date = today
        self.save(update_fields=['current_streak_days', 'longest_streak_days', 'last_practice_date'])
    
    def update_average_scores(self):
        """Update average performance scores."""
        # Update dictation average
        dictation_attempts = DictationAttempt.objects.filter(user=self.user)
        if dictation_attempts.exists():
            avg_dictation = dictation_attempts.aggregate(avg=models.Avg('accuracy_score'))['avg']
            self.average_dictation_score = avg_dictation or 0
        
        # Update comprehension average
        comprehension_attempts = ComprehensionAttempt.objects.filter(user=self.user)
        if comprehension_attempts.exists():
            avg_comprehension = comprehension_attempts.aggregate(avg=models.Avg('percentage'))['avg']
            self.average_comprehension_score = avg_comprehension or 0
        
        # Update accent identification accuracy
        accent_quizzes = AccentQuiz.objects.filter(user=self.user)
        if accent_quizzes.exists():
            correct_count = accent_quizzes.filter(is_correct=True).count()
            accuracy = (correct_count / accent_quizzes.count()) * 100
            self.accent_identification_accuracy = accuracy
        
        self.save(update_fields=['average_dictation_score', 'average_comprehension_score', 'accent_identification_accuracy'])
