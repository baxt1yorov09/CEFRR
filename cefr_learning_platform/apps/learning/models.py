"""
Models for Learning module - Lessons, Progress, Categories.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class LessonCategory(models.Model):
    """Lesson categories for organization."""
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True)
    color = models.CharField(max_length=7, default='#3B82F6')
    is_active = models.BooleanField(default=True)
    sort_order = models.IntegerField(default=0)
    
    class Meta:
        db_table = 'lesson_categories'
        verbose_name = 'Lesson Category'
        verbose_name_plural = 'Lesson Categories'
        ordering = ['sort_order', 'name']
    
    def __str__(self):
        return self.name


class Lesson(models.Model):
    """Main lesson model."""
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    content = models.TextField()
    
    # Classification
    level = models.CharField(max_length=2, choices=CEFR_LEVELS)
    category = models.ForeignKey(LessonCategory, on_delete=models.CASCADE, related_name='lessons')
    
    # Media
    thumbnail = models.ImageField(upload_to='lesson_thumbnails/', blank=True)
    audio_url = models.URLField(blank=True)
    video_url = models.URLField(blank=True)
    
    # Metadata
    duration_minutes = models.IntegerField(default=30)
    difficulty_score = models.IntegerField(default=1, help_text="1-10 difficulty scale")
    tags = models.JSONField(default=list, blank=True)
    
    # Gamification
    coin_reward = models.IntegerField(default=10)
    xp_reward = models.IntegerField(default=20)
    
    # Premium
    is_premium = models.BooleanField(default=False)
    unlock_price_coins = models.IntegerField(default=0)
    
    # Status
    is_published = models.BooleanField(default=False)
    view_count = models.IntegerField(default=0)
    rating = models.FloatField(default=0.0)
    rating_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'lessons'
        verbose_name = 'Lesson'
        verbose_name_plural = 'Lessons'
        indexes = [
            models.Index(fields=['level']),
            models.Index(fields=['category']),
            models.Index(fields=['is_published']),
            models.Index(fields=['rating']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} ({self.level})"


class UserLessonProgress(models.Model):
    """Track user progress on lessons."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='lesson_progress')
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='user_progress')
    
    # Progress tracking
    completion_percentage = models.IntegerField(default=0)
    is_completed = models.BooleanField(default=False)
    is_bookmarked = models.BooleanField(default=False)
    
    # Timing
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    last_accessed_at = models.DateTimeField(auto_now=True)
    total_time_spent_minutes = models.IntegerField(default=0)
    
    # Position tracking
    current_position = models.IntegerField(default=0)  # For video/audio
    bookmarks = models.JSONField(default=list, blank=True)  # Timestamp bookmarks
    
    # Notes
    notes = models.TextField(blank=True)
    
    class Meta:
        db_table = 'user_lesson_progress'
        verbose_name = 'User Lesson Progress'
        verbose_name_plural = 'User Lesson Progress'
        unique_together = ('user', 'lesson')
        indexes = [
            models.Index(fields=['user', 'last_accessed_at']),
            models.Index(fields=['is_completed']),
        ]
        ordering = ['-last_accessed_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.lesson.title}"


class UserActivity(models.Model):
    """Track user activity across all modules."""
    ACTIVITY_TYPES = [
        ('vocabulary', 'Vocabulary'),
        ('speaking', 'Speaking'),
        ('reading', 'Reading'),
        ('writing', 'Writing'),
        ('listening', 'Listening'),
        ('movies', 'Movies'),
        ('books', 'Books'),
        ('tests', 'Tests'),
        ('chatbot', 'Chatbot'),
        ('translation', 'Translation'),
        ('social', 'Social'),
        ('teachers', 'Teachers'),
        ('gamification', 'Gamification'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_activities')
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    
    # Activity details
    module = models.CharField(max_length=50)
    action = models.CharField(max_length=100)
    duration_minutes = models.IntegerField(null=True, blank=True)
    points_earned = models.IntegerField(default=0)
    coins_earned = models.IntegerField(default=0)
    
    # Additional data
    metadata = models.JSONField(default=dict, blank=True, null=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'learning_user_activities'
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.activity_type} - {self.action}"


class UserStats(models.Model):
    """Comprehensive user statistics."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='stats')
    
    # Overall progress
    current_level = models.CharField(max_length=2, default='A1')
    level_progress = models.FloatField(default=0.0)  # 0-100
    total_xp = models.IntegerField(default=0)
    current_streak = models.IntegerField(default=0)
    longest_streak = models.IntegerField(default=0)
    
    # Module-specific scores (0-100)
    vocabulary_score = models.FloatField(default=0.0)
    speaking_score = models.FloatField(default=0.0)
    reading_score = models.FloatField(default=0.0)
    writing_score = models.FloatField(default=0.0)
    listening_score = models.FloatField(default=0.0)
    grammar_score = models.FloatField(default=0.0)
    
    # Activity statistics
    total_study_time = models.IntegerField(default=0)  # minutes
    total_sessions = models.IntegerField(default=0)
    average_session_duration = models.FloatField(default=0.0)
    
    # Content statistics
    vocabulary_words_learned = models.IntegerField(default=0)
    books_read = models.IntegerField(default=0)
    podcasts_listened = models.IntegerField(default=0)
    movies_watched = models.IntegerField(default=0)
    essays_written = models.IntegerField(default=0)
    tests_completed = models.IntegerField(default=0)
    
    # Achievement statistics
    badges_earned = models.IntegerField(default=0)
    challenges_completed = models.IntegerField(default=0)
    friends_count = models.IntegerField(default=0)
    
    # Time tracking
    last_active_date = models.DateField(null=True, blank=True)
    current_week_minutes = models.IntegerField(default=0)
    current_month_minutes = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_stats'
        verbose_name = 'User Stats'
        verbose_name_plural = 'User Stats'
        indexes = []
    
    def __str__(self):
        return f"{self.user.email} Stats"
    
    def update_streak(self):
        """Update study streak."""
        today = timezone.now().date()
        
        if self.last_active_date == today - timezone.timedelta(days=1):
            self.current_streak += 1
            self.longest_streak = max(self.longest_streak, self.current_streak)
        elif self.last_active_date < today - timezone.timedelta(days=1):
            self.current_streak = 1
        
        self.last_active_date = today
        self.save(update_fields=['current_streak', 'longest_streak', 'last_active_date'])


class DailyGoal(models.Model):
    """Daily study goals for users."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_daily_goals')
    
    # Goal settings
    target_minutes = models.IntegerField(default=30)
    target_vocabulary = models.IntegerField(default=10)
    target_sessions = models.IntegerField(default=3)
    
    # Progress tracking
    minutes_completed = models.IntegerField(default=0)
    vocabulary_completed = models.IntegerField(default=0)
    sessions_completed = models.IntegerField(default=0)
    
    # Status
    is_completed = models.BooleanField(default=False)
    completion_percentage = models.FloatField(default=0.0)
    
    # Timestamps
    date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'daily_goals'
        verbose_name = 'Daily Goal'
        verbose_name_plural = 'Daily Goals'
        unique_together = ('user', 'date')
        indexes = []
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.user.email} - {self.date}"
    
    def update_progress(self):
        """Update goal progress."""
        total_targets = self.target_minutes + self.target_vocabulary + self.target_sessions
        total_completed = self.minutes_completed + self.vocabulary_completed + self.sessions_completed
        
        if total_targets > 0:
            self.completion_percentage = (total_completed / total_targets) * 100
        
        # Check if goal is completed
        if (self.minutes_completed >= self.target_minutes and
            self.vocabulary_completed >= self.target_vocabulary and
            self.sessions_completed >= self.target_sessions):
            self.is_completed = True
        
        self.save(update_fields=['completion_percentage', 'is_completed'])


class UserAchievement(models.Model):
    """User achievements and badges."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='achievements')
    
    # Achievement details
    badge_name = models.CharField(max_length=100)
    badge_icon = models.CharField(max_length=50)
    description = models.TextField()
    category = models.CharField(max_length=50)
    
    # Achievement data
    points_value = models.IntegerField(default=0)
    coins_reward = models.IntegerField(default=0)
    
    # Progress tracking
    progress_value = models.FloatField(default=0.0)
    target_value = models.FloatField(default=1.0)
    is_unlocked = models.BooleanField(default=False)
    
    # Timestamps
    earned_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_achievements'
        verbose_name = 'User Achievement'
        verbose_name_plural = 'User Achievements'
        unique_together = ('user', 'badge_name')
        indexes = []
        ordering = ['-earned_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.badge_name}"
    
    def update_progress(self, increment=1.0):
        """Update achievement progress."""
        self.progress_value = min(self.target_value, self.progress_value + increment)
        
        if self.progress_value >= self.target_value and not self.is_unlocked:
            self.is_unlocked = True
            self.earned_at = timezone.now()
        
        self.save(update_fields=['progress_value', 'is_unlocked', 'earned_at'])


class Leaderboard(models.Model):
    """Leaderboard entries."""
    LEADERBOARD_TYPES = [
        ('weekly', 'Weekly'),
        ('monthly', 'Monthly'),
        ('all_time', 'All Time'),
        ('module', 'Module Specific'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_leaderboard_entries')
    
    # Leaderboard details
    leaderboard_type = models.CharField(max_length=20, choices=LEADERBOARD_TYPES)
    module = models.CharField(max_length=50, blank=True)
    
    # Ranking data
    rank = models.IntegerField()
    score = models.IntegerField()
    xp_points = models.IntegerField()
    coins_earned = models.IntegerField()
    
    # Period
    period_start = models.DateField()
    period_end = models.DateField()
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'learning_leaderboards'
        verbose_name = 'Leaderboard'
        verbose_name_plural = 'Leaderboards'
        indexes = []
        ordering = ['leaderboard_type', 'rank']
    
    def __str__(self):
        return f"{self.user.email} - {self.leaderboard_type} - Rank {self.rank}"


class Recommendation(models.Model):
    """Personalized recommendations for users."""
    RECOMMENDATION_TYPES = [
        ('lesson', 'Lesson'),
        ('exercise', 'Exercise'),
        ('test', 'Test'),
        ('challenge', 'Challenge'),
        ('content', 'Content'),
        ('social', 'Social Activity'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_recommendations')
    
    # Recommendation details
    recommendation_type = models.CharField(max_length=20, choices=RECOMMENDATION_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Content reference
    module = models.CharField(max_length=50)
    content_id = models.IntegerField()
    content_url = models.CharField(max_length=500, blank=True)
    
    # Recommendation data
    priority = models.IntegerField(default=0)  # Higher = more important
    estimated_duration = models.IntegerField(null=True, blank=True)  # minutes
    coins_reward = models.IntegerField(default=0)
    xp_reward = models.IntegerField(default=0)
    
    # Status
    is_viewed = models.BooleanField(default=False)
    is_completed = models.BooleanField(default=False)
    is_dismissed = models.BooleanField(default=False)
    
    # AI data
    confidence_score = models.FloatField(default=0.0)  # 0-1
    reasoning = models.TextField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'recommendations'
        verbose_name = 'Recommendation'
        verbose_name_plural = 'Recommendations'
        indexes = []
        ordering = ['-priority', '-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"


class StudySession(models.Model):
    """Individual study sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='study_sessions')
    
    # Session details
    module = models.CharField(max_length=50)
    activity_type = models.CharField(max_length=50)
    
    # Timing
    start_time = models.DateTimeField()
    end_time = models.DateTimeField(null=True, blank=True)
    duration_minutes = models.IntegerField(default=0)
    
    # Session data
    activities_completed = models.IntegerField(default=0)
    points_earned = models.IntegerField(default=0)
    coins_earned = models.IntegerField(default=0)
    
    # Quality metrics
    focus_score = models.FloatField(null=True, blank=True)  # 0-100
    completion_rate = models.FloatField(default=0.0)  # 0-100
    
    # Additional data
    metadata = models.JSONField(default=dict, blank=True, null=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'study_sessions'
        verbose_name = 'Study Session'
        verbose_name_plural = 'Study Sessions'
        indexes = []
        ordering = ['-start_time']
    
    def __str__(self):
        return f"{self.user.email} - {self.module} - {self.duration_minutes}min"
    
    def end_session(self):
        """End the study session."""
        self.end_time = timezone.now()
        if self.start_time:
            self.duration_minutes = int((self.end_time - self.start_time).total_seconds() / 60)
        self.save(update_fields=['end_time', 'duration_minutes'])


class LearningPath(models.Model):
    """Personalized learning paths for users."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='learning_paths')
    
    # Path details
    name = models.CharField(max_length=200)
    description = models.TextField()
    target_level = models.CharField(max_length=2)
    current_level = models.CharField(max_length=2)
    
    # Progress tracking
    total_steps = models.IntegerField(default=0)
    completed_steps = models.IntegerField(default=0)
    progress_percentage = models.FloatField(default=0.0)
    
    # Path content
    steps = models.JSONField(default=list, blank=True, null=True)  # List of step objects
    estimated_duration = models.IntegerField(null=True, blank=True)  # hours
    
    # Status
    is_active = models.BooleanField(default=True)
    is_completed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'learning_paths'
        verbose_name = 'Learning Path'
        verbose_name_plural = 'Learning Paths'
        indexes = []
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.name}"
    
    def update_progress(self):
        """Update path progress."""
        if self.total_steps > 0:
            self.progress_percentage = (self.completed_steps / self.total_steps) * 100
        
        if self.progress_percentage >= 100 and not self.is_completed:
            self.is_completed = True
            self.completed_at = timezone.now()
        
        self.save(update_fields=['progress_percentage', 'is_completed', 'completed_at'])


class UserInsight(models.Model):
    """AI-generated insights about user learning."""
    INSIGHT_TYPES = [
        ('strength', 'Strength'),
        ('weakness', 'Weakness'),
        ('recommendation', 'Recommendation'),
        ('achievement', 'Achievement'),
        ('trend', 'Trend'),
        ('milestone', 'Milestone'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='insights')
    
    # Insight details
    insight_type = models.CharField(max_length=20, choices=INSIGHT_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    # Data
    confidence_score = models.FloatField(default=0.0)  # 0-1
    supporting_data = models.JSONField(default=dict, blank=True, null=True)
    
    # Actionability
    is_actionable = models.BooleanField(default=False)
    suggested_actions = models.JSONField(default=list, blank=True, null=True)
    
    # Status
    is_read = models.BooleanField(default=False)
    is_dismissed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_insights'
        verbose_name = 'User Insight'
        verbose_name_plural = 'User Insights'
        indexes = []
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"


class PlatformAnalytics(models.Model):
    """Platform-wide analytics data."""
    METRIC_TYPES = [
        ('daily_active_users', 'Daily Active Users'),
        ('weekly_active_users', 'Weekly Active Users'),
        ('monthly_active_users', 'Monthly Active Users'),
        ('total_revenue', 'Total Revenue'),
        ('user_retention', 'User Retention'),
        ('engagement_rate', 'Engagement Rate'),
        ('conversion_rate', 'Conversion Rate'),
        ('average_session_duration', 'Average Session Duration'),
    ]
    
    metric_type = models.CharField(max_length=50, choices=METRIC_TYPES)
    value = models.FloatField()
    
    # Dimensions
    date = models.DateField()
    module = models.CharField(max_length=50, blank=True)
    user_level = models.CharField(max_length=2, blank=True)
    user_country = models.CharField(max_length=10, blank=True)
    
    # Additional data
    metadata = models.JSONField(default=dict, blank=True, null=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'platform_analytics'
        verbose_name = 'Platform Analytics'
        verbose_name_plural = 'Platform Analytics'
        unique_together = [('metric_type', 'date', 'module', 'user_level', 'user_country')]
        indexes = []
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.metric_type} - {self.date}"


class Report(models.Model):
    """Generated reports for users and admins."""
    REPORT_TYPES = [
        ('progress', 'Progress Report'),
        ('weekly', 'Weekly Report'),
        ('monthly', 'Monthly Report'),
        ('module', 'Module Report'),
        ('achievement', 'Achievement Report'),
        ('recommendation', 'Recommendation Report'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reports')
    
    # Report details
    report_type = models.CharField(max_length=20, choices=REPORT_TYPES)
    title = models.CharField(max_length=200)
    content = models.TextField()
    
    # Report data
    data = models.JSONField(default=dict, blank=True, null=True)
    charts = models.JSONField(default=list, blank=True, null=True)
    
    # File data
    file_path = models.CharField(max_length=500, blank=True)
    file_format = models.CharField(max_length=10, default='pdf')
    
    # Status
    is_generated = models.BooleanField(default=False)
    is_downloaded = models.BooleanField(default=False)
    
    # Timestamps
    period_start = models.DateField()
    period_end = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    generated_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'reports'
        verbose_name = 'Report'
        verbose_name_plural = 'Reports'
        indexes = []
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"
