"""
Models for user profile and settings management.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import RegexValidator
import uuid

User = get_user_model()


class UserProfile(models.Model):
    """Extended user profile information."""
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
        ('prefer_not_to_say', 'Prefer not to say'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    
    # Basic Information
    first_name = models.CharField(max_length=100, blank=True)
    last_name = models.CharField(max_length=100, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=20, choices=GENDER_CHOICES, blank=True)
    
    # Location
    country = models.CharField(max_length=100, blank=True)
    city = models.CharField(max_length=100, blank=True)
    timezone = models.CharField(max_length=50, default='UTC')
    
    # Bio and Interests
    bio = models.TextField(max_length=500, blank=True)
    interests = models.JSONField(default=list, blank=True)
    
    # Profile Photo
    profile_photo = models.ImageField(
        upload_to='profile_photos/',
        null=True,
        blank=True,
        help_text="Profile picture"
    )
    
    # Learning Profile
    current_level = models.CharField(
        max_length=2,
        choices=[
            ('A1', 'A1 - Beginner'),
            ('A2', 'A2 - Elementary'),
            ('B1', 'B1 - Intermediate'),
            ('B2', 'B2 - Upper Intermediate'),
            ('C1', 'C1 - Advanced'),
            ('C2', 'C2 - Proficiency'),
        ],
        default='A1'
    )
    
    learning_goals = models.JSONField(default=list, blank=True)
    target_level = models.CharField(
        max_length=2,
        choices=[
            ('A1', 'A1 - Beginner'),
            ('A2', 'A2 - Elementary'),
            ('B1', 'B1 - Intermediate'),
            ('B2', 'B2 - Upper Intermediate'),
            ('C1', 'C1 - Advanced'),
            ('C2', 'C2 - Proficiency'),
        ],
        blank=True
    )
    
    # Languages
    native_languages = models.JSONField(default=list, blank=True)
    learning_languages = models.JSONField(default=list, blank=True)
    
    # Social Links
    website = models.URLField(blank=True)
    linkedin = models.URLField(blank=True)
    instagram = models.CharField(max_length=100, blank=True)
    twitter = models.CharField(max_length=100, blank=True)
    
    # Privacy Settings
    profile_visibility = models.CharField(
        max_length=20,
        choices=[
            ('public', 'Public'),
            ('friends', 'Friends Only'),
            ('private', 'Private'),
        ],
        default='public'
    )
    
    show_online_status = models.BooleanField(default=True)
    show_activity = models.BooleanField(default=False)
    allow_friend_requests = models.BooleanField(default=True)
    
    # Profile Display Settings
    show_study_stats = models.BooleanField(default=True)
    show_current_level = models.BooleanField(default=True)
    show_badges = models.BooleanField(default=True)
    show_study_time = models.BooleanField(default=False)
    show_test_scores = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_profiles'
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['country']),
            models.Index(fields=['current_level']),
            models.Index(fields=['profile_visibility']),
        ]
    
    def __str__(self):
        return f"{self.user.email} Profile"
    
    @property
    def full_name(self):
        """Get user's full name."""
        if self.first_name and self.last_name:
            return f"{self.first_name} {self.last_name}"
        return self.user.email.split('@')[0]
    
    @property
    def display_name(self):
        """Get display name for UI."""
        if self.first_name:
            return self.first_name
        return self.user.email.split('@')[0]


class UserSettings(models.Model):
    """User application settings."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='settings')
    
    # Notification Preferences
    email_notifications = models.BooleanField(default=True)
    daily_reminders = models.BooleanField(default=True)
    weekly_progress_reports = models.BooleanField(default=True)
    friend_requests = models.BooleanField(default=True)
    new_messages = models.BooleanField(default=True)
    marketing_emails = models.BooleanField(default=False)
    push_notifications = models.BooleanField(default=False)
    streak_reminders = models.BooleanField(default=True)
    goal_completions = models.BooleanField(default=True)
    friend_activities = models.BooleanField(default=False)
    promotional_offers = models.BooleanField(default=False)
    in_app_notifications = models.BooleanField(default=True)
    test_results = models.BooleanField(default=True)
    new_badges = models.BooleanField(default=True)
    leaderboard_changes = models.BooleanField(default=True)
    
    # Notification Timing
    reminder_time = models.TimeField(default='15:00:00')
    quiet_hours_start = models.TimeField(default='23:00:00')
    quiet_hours_end = models.TimeField(default='07:00:00')
    
    # Learning Preferences
    interface_language = models.CharField(
        max_length=10,
        choices=[
            ('en', 'English'),
            ('uz', 'Uzbek'),
            ('ru', 'Russian'),
        ],
        default='en'
    )
    
    # Study Reminders
    daily_study_reminder = models.BooleanField(default=True)
    study_reminder_time = models.TimeField(default='15:00:00')
    study_reminder_days = models.JSONField(
        default=list,
        help_text="Days of week for reminders [0-6 where 0=Monday]"
    )
    
    # Daily Goals
    daily_study_time_goal = models.IntegerField(default=30)  # minutes
    daily_new_words_goal = models.IntegerField(default=10)
    
    # Content Preferences
    content_difficulty = models.CharField(
        max_length=20,
        choices=[
            ('easy', 'Easy (A1-A2)'),
            ('medium', 'Medium (B1-B2)'),
            ('hard', 'Hard (C1-C2)'),
            ('mixed', 'Mixed (All levels)'),
        ],
        default='medium'
    )
    
    # Subtitle Preferences
    default_subtitle = models.CharField(
        max_length=10,
        choices=[
            ('en', 'English'),
            ('uz', 'Uzbek'),
            ('ru', 'Russian'),
            ('none', 'None'),
        ],
        default='en'
    )
    second_subtitle = models.CharField(
        max_length=10,
        choices=[
            ('en', 'English'),
            ('uz', 'Uzbek'),
            ('ru', 'Russian'),
            ('none', 'None'),
        ],
        default='none'
    )
    auto_pause_unknown_words = models.BooleanField(default=True)
    
    # Display Settings
    theme = models.CharField(
        max_length=20,
        choices=[
            ('light', 'Light'),
            ('dark', 'Dark'),
            ('auto', 'Auto'),
        ],
        default='light'
    )
    font_size = models.CharField(
        max_length=20,
        choices=[
            ('small', 'Small'),
            ('medium', 'Medium'),
            ('large', 'Large'),
        ],
        default='medium'
    )
    color_scheme = models.CharField(
        max_length=20,
        choices=[
            ('blue', 'Blue'),
            ('green', 'Green'),
            ('purple', 'Purple'),
            ('orange', 'Orange'),
        ],
        default='blue'
    )
    
    # Accessibility
    high_contrast_mode = models.BooleanField(default=False)
    larger_text = models.BooleanField(default=False)
    reduce_animations = models.BooleanField(default=False)
    closed_captions = models.BooleanField(default=True)
    
    # Data & Storage
    download_video_quality = models.CharField(
        max_length=20,
        choices=[
            ('low', 'Low (480p)'),
            ('medium', 'Medium (720p)'),
            ('high', 'High (1080p)'),
        ],
        default='medium'
    )
    download_audio_quality = models.CharField(
        max_length=20,
        choices=[
            ('low', 'Low (128kbps)'),
            ('medium', 'Medium (192kbps)'),
            ('high', 'High (320kbps)'),
        ],
        default='high'
    )
    auto_download_lessons = models.BooleanField(default=False)
    auto_download_subtitles = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_settings'
        verbose_name = 'User Settings'
        verbose_name_plural = 'User Settings'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['theme']),
            models.Index(fields=['interface_language']),
        ]
    
    def __str__(self):
        return f"{self.user.email} Settings"


class UserGoal(models.Model):
    """User learning goals."""
    GOAL_TYPES = [
        ('level', 'Reach CEFR Level'),
        ('exam', 'Pass Exam'),
        ('vocabulary', 'Learn Vocabulary'),
        ('reading', 'Read Books'),
        'movies', 'Watch Movies'),
        ('speaking', 'Speaking Practice'),
        ('time', 'Study Time'),
        ('streak', 'Maintain Streak'),
    ]
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('completed', 'Completed'),
        ('paused', 'Paused'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='goals')
    goal_type = models.CharField(max_length=20, choices=GOAL_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    
    # Target and Progress
    target_value = models.IntegerField()
    current_value = models.IntegerField(default=0)
    target_date = models.DateField()
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_goals'
        verbose_name = 'User Goal'
        verbose_name_plural = 'User Goals'
        indexes = [
            models.Index(fields=['user', 'status']),
            models.Index(fields=['goal_type']),
            models.Index(fields=['target_date']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.title}"
    
    @property
    def progress_percentage(self):
        """Calculate progress percentage."""
        if self.target_value > 0:
            return min(100, (self.current_value / self.target_value) * 100)
        return 0
    
    def complete(self):
        """Mark goal as completed."""
        self.status = 'completed'
        self.current_value = self.target_value
        self.completed_at = timezone.now()
        self.save()


class UserSession(models.Model):
    """Active user sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sessions')
    session_key = models.CharField(max_length=255, unique=True)
    
    # Device Information
    device_type = models.CharField(
        max_length=50,
        choices=[
            ('web', 'Web Browser'),
            ('mobile', 'Mobile App'),
            ('tablet', 'Tablet'),
            ('desktop', 'Desktop App'),
        ]
    )
    device_name = models.CharField(max_length=200, blank=True)
    platform = models.CharField(max_length=100, blank=True)
    browser = models.CharField(max_length=100, blank=True)
    
    # Location
    ip_address = models.GenericIPAddressField()
    country = models.CharField(max_length=100, blank=True)
    city = models.CharField(max_length=100, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    last_activity = models.DateTimeField(auto_now=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    
    class Meta:
        db_table = 'user_sessions'
        verbose_name = 'User Session'
        verbose_name_plural = 'User Sessions'
        indexes = [
            models.Index(fields=['user', 'is_active']),
            models.Index(fields=['session_key']),
            models.Index(fields=['expires_at']),
        ]
        ordering = ['-last_activity']
    
    def __str__(self):
        return f"{self.user.email} - {self.device_name}"


class ConnectedAccount(models.Model):
    """Connected social accounts."""
    PROVIDER_CHOICES = [
        ('google', 'Google'),
        ('facebook', 'Facebook'),
        ('apple', 'Apple'),
        ('github', 'GitHub'),
        ('microsoft', 'Microsoft'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='connected_accounts')
    provider = models.CharField(max_length=20, choices=PROVIDER_CHOICES)
    provider_id = models.CharField(max_length=255)
    provider_data = models.JSONField(default=dict, blank=True)
    
    # Account Info
    email = models.EmailField(blank=True)
    name = models.CharField(max_length=200, blank=True)
    avatar_url = models.URLField(blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_verified = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_sync = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'connected_accounts'
        verbose_name = 'Connected Account'
        verbose_name_plural = 'Connected Accounts'
        unique_together = ['user', 'provider']
        indexes = [
            models.Index(fields=['user', 'provider']),
            models.Index(fields=['provider', 'provider_id']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.provider.title()}"


class UserActivityLog(models.Model):
    """Log of user activities for analytics."""
    ACTIVITY_TYPES = [
        ('login', 'Login'),
        ('logout', 'Logout'),
        ('profile_update', 'Profile Update'),
        ('settings_change', 'Settings Change'),
        ('goal_created', 'Goal Created'),
        ('goal_completed', 'Goal Completed'),
        ('session_start', 'Session Start'),
        ('session_end', 'Session End'),
        ('password_change', 'Password Change'),
        ('email_change', 'Email Change'),
        ('account_delete', 'Account Delete'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activity_logs')
    activity_type = models.CharField(max_length=50, choices=ACTIVITY_TYPES)
    
    # Activity Details
    description = models.CharField(max_length=500)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    
    # Related Object
    object_type = models.CharField(max_length=50, blank=True)
    object_id = models.IntegerField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_activity_logs'
        verbose_name = 'User Activity Log'
        verbose_name_plural = 'User Activity Logs'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['activity_type']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.activity_type}"


class UserStorage(models.Model):
    """User storage usage tracking."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='storage')
    
    # Storage Limits
    total_storage_limit = models.BigInteger(default=53687091200)  # 5GB in bytes
    used_storage = models.BigInteger(default=0)
    
    # Storage Breakdown
    profile_photos = models.BigInteger(default=0)
    lesson_downloads = models.BigInteger(default=0)
    subtitle_downloads = models.BigInteger(default=0)
    audio_downloads = models.BigInteger(default=0)
    other_files = models.BigInteger(default=0)
    
    # Timestamps
    last_calculated = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_storage'
        verbose_name = 'User Storage'
        verbose_name_plural = 'User Storage'
        indexes = [
            models.Index(fields=['user']),
        ]
    
    def __str__(self):
        return f"{self.user.email} Storage"
    
    @property
    def storage_percentage(self):
        """Calculate storage usage percentage."""
        if self.total_storage_limit > 0:
            return (self.used_storage / self.total_storage_limit) * 100
        return 0
    
    @property
    def remaining_storage(self):
        """Calculate remaining storage."""
        return max(0, self.total_storage_limit - self.used_storage)
    
    def calculate_usage(self):
        """Calculate current storage usage."""
        # This would scan all user files and update the usage
        # For now, it's a placeholder
        pass


class UserSubscription(models.Model):
    """User subscription information."""
    PLAN_CHOICES = [
        ('free', 'Free'),
        ('basic', 'Basic'),
        ('premium', 'Premium'),
        ('premium_plus', 'Premium Plus'),
    ]
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('cancelled', 'Cancelled'),
        ('expired', 'Expired'),
        ('suspended', 'Suspended'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='subscriptions')
    plan = models.CharField(max_length=20, choices=PLAN_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    
    # Billing
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    billing_cycle = models.CharField(
        max_length=20,
        choices=[
            ('monthly', 'Monthly'),
            ('yearly', 'Yearly'),
        ]
    )
    
    # Dates
    started_at = models.DateTimeField(auto_now_add=True)
    ends_at = models.DateTimeField()
    cancelled_at = models.DateTimeField(null=True, blank=True)
    
    # Payment Provider
    provider = models.CharField(max_length=50, blank=True)
    provider_subscription_id = models.CharField(max_length=100, blank=True)
    
    # Features
    features = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_subscriptions'
        verbose_name = 'User Subscription'
        verbose_name_plural = 'User Subscriptions'
        indexes = [
            models.Index(fields=['user', 'status']),
            models.Index(fields=['plan']),
            models.Index(fields=['status', 'ends_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.plan.title()} ({self.status})"
    
    @property
    def is_active(self):
        """Check if subscription is currently active."""
        return self.status == 'active' and self.ends_at > timezone.now()
    
    def cancel(self):
        """Cancel subscription."""
        self.status = 'cancelled'
        self.cancelled_at = timezone.now()
        self.save()
