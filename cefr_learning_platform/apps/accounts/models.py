"""
Custom User model and related models for CEFR Learning Platform.
"""
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone
from django.core.validators import RegexValidator
from django.conf import settings
import uuid


class User(AbstractUser):
    """
    Custom User model with CEFR levels and gamification features.
    """
    ROLE_CHOICES = [
        ('student', 'Student'),
        ('teacher', 'Teacher'),
        ('admin', 'Admin'),
    ]
    
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    # Basic Information
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    email = models.EmailField(unique=True)
    phone_regex = RegexValidator(
        regex=r'^\+?1?\d{9,15}$',
        message="Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed."
    )
    phone = models.CharField(validators=[phone_regex], max_length=17, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    country = models.CharField(max_length=100, blank=True)
    city = models.CharField(max_length=100, blank=True)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    bio = models.TextField(max_length=500, blank=True)
    
    # Learning Profile
    current_level = models.CharField(max_length=2, choices=CEFR_LEVELS, default='A1')
    target_level = models.CharField(max_length=2, choices=CEFR_LEVELS, null=True, blank=True)
    daily_goal_minutes = models.IntegerField(default=30)
    
    # Skill Scores (0-100)
    grammar_score = models.IntegerField(default=0)
    vocabulary_score = models.IntegerField(default=0)
    reading_score = models.IntegerField(default=0)
    writing_score = models.IntegerField(default=0)
    listening_score = models.IntegerField(default=0)
    speaking_score = models.IntegerField(default=0)
    
    # Gamification
    coins = models.IntegerField(default=0)
    xp_points = models.IntegerField(default=0)
    current_streak = models.IntegerField(default=0)
    longest_streak = models.IntegerField(default=0)
    last_activity = models.DateField(auto_now=True)
    
    # Subscription
    is_premium = models.BooleanField(default=False)
    premium_until = models.DateTimeField(null=True, blank=True)
    
    # Preferences
    notification_enabled = models.BooleanField(default=True)
    email_notifications = models.BooleanField(default=True)
    dark_mode = models.BooleanField(default=False)
    interface_language = models.CharField(max_length=10, default='uz')
    
    # Status
    is_verified = models.BooleanField(default=False)
    email_verification_token = models.UUIDField(default=uuid.uuid4, editable=False, null=True, blank=True)
    email_verification_code = models.CharField(max_length=6, blank=True, null=True)
    email_verification_expires = models.DateTimeField(null=True, blank=True)
    password_reset_token = models.UUIDField(default=uuid.uuid4, editable=False)
    password_reset_expires = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    
    class Meta:
        db_table = 'users'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
        indexes = [
            models.Index(fields=['email']),
            models.Index(fields=['username']),
            models.Index(fields=['current_level']),
            models.Index(fields=['role']),
            models.Index(fields=['created_at']),
        ]
    
    def __str__(self):
        return self.email
    
    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}".strip()
    
    @property
    def is_premium_active(self):
        if self.is_premium and self.premium_until:
            return timezone.now() < self.premium_until
        return self.is_premium
    
    @property
    def level_progress(self):
        """Calculate overall progress to next level."""
        level_scores = {
            'A1': 0, 'A2': 20, 'B1': 40, 'B2': 60, 'C1': 80, 'C2': 100
        }
        current_score = level_scores.get(self.current_level, 0)
        next_level_score = min(current_score + 20, 100)
        
        # Calculate average skill score
        avg_skill_score = (
            self.grammar_score + self.vocabulary_score + 
            self.reading_score + self.writing_score + 
            self.listening_score + self.speaking_score
        ) / 6
        
        progress = (avg_skill_score - current_score) / (next_level_score - current_score) * 100
        return max(0, min(100, progress))
    
    def update_streak(self):
        """Update learning streak based on activity."""
        today = timezone.now().date()
        if self.last_activity == today:
            return  # Already updated today
        
        yesterday = today - timezone.timedelta(days=1)
        if self.last_activity == yesterday:
            self.current_streak += 1
            self.longest_streak = max(self.longest_streak, self.current_streak)
        else:
            self.current_streak = 1
        
        self.last_activity = today
        self.save(update_fields=['current_streak', 'longest_streak', 'last_activity'])
    
    def add_coins(self, amount, reason):
        """Add coins to user account."""
        self.coins += amount
        self.save(update_fields=['coins'])
        
        # Create transaction record
        CoinTransaction.objects.create(
            user=self,
            transaction_type='earn',
            amount=amount,
            description=reason,
            balance_after=self.coins
        )
    
    def spend_coins(self, amount, reason):
        """Spend coins from user account."""
        if self.coins < amount:
            return False
        
        self.coins -= amount
        self.save(update_fields=['coins'])
        
        # Create transaction record
        CoinTransaction.objects.create(
            user=self,
            transaction_type='spend',
            amount=-amount,
            description=reason,
            balance_after=self.coins
        )
        return True
    
    def add_xp(self, amount, reason):
        """Add XP points to user account."""
        self.xp_points += amount
        self.save(update_fields=['xp_points'])
        
        # Create XP transaction record
        XPTransaction.objects.create(
            user=self,
            amount=amount,
            description=reason,
            balance_after=self.xp_points
        )


class UserProfile(models.Model):
    """
    Extended user profile information.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    
    # Learning Preferences
    learning_style = models.CharField(
        max_length=20,
        choices=[
            ('visual', 'Visual'),
            ('auditory', 'Auditory'),
            ('reading', 'Reading'),
            ('kinesthetic', 'Kinesthetic'),
        ],
        default='visual'
    )
    
    interests = models.JSONField(default=list, blank=True)  # List of interest tags
    goals = models.JSONField(default=list, blank=True)  # List of learning goals
    
    # Time Zone and Schedule
    timezone = models.CharField(max_length=50, default='UTC')
    preferred_study_time = models.TimeField(null=True, blank=True)
    study_days = models.JSONField(default=list, blank=True)  # [1,2,3,4,5] for Mon-Fri
    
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
    
    show_progress = models.BooleanField(default=True)
    show_achievements = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_profiles'
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'
    
    def __str__(self):
        return f"{self.user.email} - Profile"


class UserGoal(models.Model):
    """
    User learning goals and targets.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='goals')
    
    goal_type = models.CharField(
        max_length=50,
        choices=[
            ('level', 'Reach CEFR Level'),
            ('vocabulary', 'Learn Vocabulary'),
            ('speaking', 'Improve Speaking'),
            ('writing', 'Improve Writing'),
            ('reading', 'Improve Reading'),
            ('listening', 'Improve Listening'),
            ('test', 'Pass Test'),
            ('time', 'Study Time'),
        ]
    )
    
    target_value = models.CharField(max_length=200)  # e.g., "B2", "1000 words", "30 days"
    target_date = models.DateField()
    
    # Progress tracking
    current_progress = models.IntegerField(default=0)  # Percentage
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'user_goals'
        verbose_name = 'User Goal'
        verbose_name_plural = 'User Goals'
        indexes = [
            models.Index(fields=['user', 'is_active']),
            models.Index(fields=['goal_type']),
            models.Index(fields=['target_date']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.goal_type}: {self.target_value}"


class UserActivity(models.Model):
    """
    Track user activities for analytics and progress.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    
    activity_type = models.CharField(
        max_length=50,
        choices=[
            ('login', 'Login'),
            ('lesson_start', 'Lesson Started'),
            ('lesson_complete', 'Lesson Completed'),
            ('test_start', 'Test Started'),
            ('test_complete', 'Test Completed'),
            ('vocabulary_review', 'Vocabulary Review'),
            ('speaking_practice', 'Speaking Practice'),
            ('reading', 'Reading'),
            ('writing', 'Writing'),
            ('listening', 'Listening'),
            ('movie_watch', 'Movie Watched'),
            ('book_read', 'Book Read'),
            ('social', 'Social Activity'),
        ]
    )
    
    # Activity details
    content_type = models.CharField(max_length=50, blank=True)  # lesson, test, movie, etc.
    content_id = models.IntegerField(null=True, blank=True)
    content_title = models.CharField(max_length=200, blank=True)
    
    # Duration and metrics
    duration_seconds = models.IntegerField(null=True, blank=True)
    score = models.IntegerField(null=True, blank=True)
    coins_earned = models.IntegerField(default=0)
    xp_earned = models.IntegerField(default=0)
    
    # Additional metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    date = models.DateField(auto_now_add=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_activities'
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
        indexes = [
            models.Index(fields=['user', 'date']),
            models.Index(fields=['activity_type']),
            models.Index(fields=['created_at']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.activity_type} at {self.created_at}"


class CoinTransaction(models.Model):
    """
    Track coin transactions for each user.
    """
    TRANSACTION_TYPES = [
        ('earn', 'Earned'),
        ('spend', 'Spent'),
        ('bonus', 'Bonus'),
        ('refund', 'Refund'),
        ('penalty', 'Penalty'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='coin_transactions')
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    amount = models.IntegerField()
    description = models.CharField(max_length=200)
    balance_after = models.IntegerField()
    
    # Related object (optional)
    content_type = models.CharField(max_length=50, blank=True)
    content_id = models.IntegerField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'coin_transactions'
        verbose_name = 'Coin Transaction'
        verbose_name_plural = 'Coin Transactions'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['transaction_type']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.transaction_type}: {self.amount} coins"


class XPTransaction(models.Model):
    """
    Track XP transactions for each user.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='xp_transactions')
    amount = models.IntegerField()
    description = models.CharField(max_length=200)
    balance_after = models.IntegerField()
    
    # Related object (optional)
    content_type = models.CharField(max_length=50, blank=True)
    content_id = models.IntegerField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'xp_transactions'
        verbose_name = 'XP Transaction'
        verbose_name_plural = 'XP Transactions'
        indexes = [
            models.Index(fields=['user', 'created_at']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - XP: {self.amount}"


class PlacementTest(models.Model):
    """
    Placement test results and CEFR level assignment.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='placement_test')
    
    # Test scores (0-100)
    grammar_score = models.IntegerField(default=0)
    vocabulary_score = models.IntegerField(default=0)
    reading_score = models.IntegerField(default=0)
    listening_score = models.IntegerField(default=0)
    speaking_score = models.IntegerField(default=0)
    writing_score = models.IntegerField(default=0)
    
    # Overall results
    total_score = models.IntegerField(default=0)
    level_assigned = models.CharField(max_length=2, choices=User.CEFR_LEVELS, default='A1')
    
    # Test metadata
    test_duration_minutes = models.IntegerField()
    questions_answered = models.IntegerField(default=0)
    questions_correct = models.IntegerField(default=0)
    
    # Recommendations
    strengths = models.JSONField(default=list, blank=True)
    weaknesses = models.JSONField(default=list, blank=True)
    recommended_study_plan = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    started_at = models.DateTimeField()
    completed_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'placement_tests'
        verbose_name = 'Placement Test'
        verbose_name_plural = 'Placement Tests'
        indexes = [
            models.Index(fields=['user', 'completed_at'], name='placement_user_completed_idx'),
            models.Index(fields=['level_assigned'], name='placement_level_assigned_idx'),
            models.Index(fields=['total_score'], name='placement_total_score_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.level_assigned}"
    
    def calculate_total_score(self):
        """Calculate total score from individual sections."""
        total = (
            self.grammar_score + self.vocabulary_score + 
            self.reading_score + self.listening_score + 
            self.speaking_score + self.writing_score
        ) / 6
        self.total_score = int(total)
        self.save(update_fields=['total_score'])
    
    def assign_cefr_level(self):
        """Assign CEFR level based on total score."""
        score = self.total_score
        if score >= 90:
            self.level_assigned = 'C2'
        elif score >= 80:
            self.level_assigned = 'C1'
        elif score >= 65:
            self.level_assigned = 'B2'
        elif score >= 50:
            self.level_assigned = 'B1'
        elif score >= 35:
            self.level_assigned = 'A2'
        else:
            self.level_assigned = 'A1'
        
        # Update user's current level
        self.user.current_level = self.level_assigned
        self.user.save(update_fields=['current_level'])
        
        self.save(update_fields=['level_assigned'])


class OnboardingStep(models.Model):
    """
    Track user onboarding progress.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='onboarding_steps')
    
    # Step information
    step_number = models.IntegerField()
    step_name = models.CharField(max_length=100)
    is_completed = models.BooleanField(default=False)
    
    # Step data
    responses = models.JSONField(default=dict, blank=True)
    time_spent_seconds = models.IntegerField(default=0)
    
    # Timestamps
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'onboarding_steps'
        verbose_name = 'Onboarding Step'
        verbose_name_plural = 'Onboarding Steps'
        unique_together = ('user', 'step_number')
        indexes = [
            models.Index(fields=['user', 'step_number'], name='onboard_user_step_idx'),
            models.Index(fields=['is_completed'], name='onboard_is_completed_idx'),
        ]
        ordering = ['step_number']
    
    def __str__(self):
        return f"{self.user.email} - Step {self.step_number}: {self.step_name}"


class EmailVerification(models.Model):
    """
    Email verification tokens and status.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='email_verifications')
    
    # Verification details
    token = models.UUIDField(default=uuid.uuid4, editable=False)
    is_verified = models.BooleanField(default=False)
    attempts = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    verified_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'email_verifications'
        verbose_name = 'Email Verification'
        verbose_name_plural = 'Email Verifications'
        indexes = [
            models.Index(fields=['user', 'is_verified'], name='email_ver_user_verified_idx'),
            models.Index(fields=['token'], name='email_ver_token_idx'),
            models.Index(fields=['expires_at'], name='email_ver_expires_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {'Verified' if self.is_verified else 'Pending'}"
    
    def is_expired(self):
        """Check if verification token has expired."""
        return timezone.now() > self.expires_at
    
    def can_retry(self):
        """Check if user can request another verification."""
        return self.attempts < 3 and not self.is_verified


class LoginHistory(models.Model):
    """
    Track user login history for security.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='login_history')
    
    # Login details
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    device_type = models.CharField(max_length=50, blank=True)
    browser = models.CharField(max_length=100, blank=True)
    location = models.CharField(max_length=200, blank=True)
    
    # Status
    is_successful = models.BooleanField(default=True)
    failure_reason = models.CharField(max_length=100, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'login_history'
        verbose_name = 'Login History'
        verbose_name_plural = 'Login History'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='login_user_created_idx'),
            models.Index(fields=['ip_address'], name='login_ip_address_idx'),
            models.Index(fields=['is_successful'], name='login_is_successful_idx'),
            models.Index(fields=['created_at'], name='login_created_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.created_at} - {'Success' if self.is_successful else 'Failed'}"


class UserSession(models.Model):
    """
    Active user sessions for session management.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='active_sessions')
    
    # Session details
    session_key = models.CharField(max_length=40, unique=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    device_info = models.JSONField(default=dict, blank=True)
    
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
            models.Index(fields=['user', 'is_active'], name='session_user_active_idx'),
            models.Index(fields=['session_key'], name='session_key_idx'),
            models.Index(fields=['expires_at'], name='session_expires_idx'),
            models.Index(fields=['last_activity'], name='session_last_activity_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.session_key[:8]}..."
    
    def is_expired(self):
        """Check if session has expired."""
        return timezone.now() > self.expires_at
    
    def extend_session(self, hours=24):
        """Extend session expiration."""
        self.expires_at = timezone.now() + timezone.timedelta(hours=hours)
        self.save(update_fields=['expires_at'])


class PasswordReset(models.Model):
    """
    Password reset requests and tokens.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='password_resets')
    
    # Reset details
    token = models.UUIDField(default=uuid.uuid4, editable=False)
    is_used = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    used_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'password_resets'
        verbose_name = 'Password Reset'
        verbose_name_plural = 'Password Resets'
        indexes = [
            models.Index(fields=['user', 'is_used'], name='pwreset_user_used_idx'),
            models.Index(fields=['token'], name='pwreset_token_idx'),
            models.Index(fields=['expires_at'], name='pwreset_expires_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {'Used' if self.is_used else 'Pending'}"
    
    def is_expired(self):
        """Check if reset token has expired."""
        return timezone.now() > self.expires_at


class TwoFactorAuth(models.Model):
    """
    Two-factor authentication settings.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='two_factor')
    
    # 2FA settings
    is_enabled = models.BooleanField(default=False)
    secret_key = models.CharField(max_length=32, blank=True)
    backup_codes = models.JSONField(default=list, blank=True)
    
    # Verification
    verified_devices = models.JSONField(default=list, blank=True)
    last_verification = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'two_factor_auth'
        verbose_name = 'Two Factor Auth'
        verbose_name_plural = 'Two Factor Auth'
    
    def __str__(self):
        return f"{self.user.email} - 2FA {'Enabled' if self.is_enabled else 'Disabled'}"
    
    def generate_backup_codes(self):
        """Generate backup codes for 2FA."""
        import random
        codes = []
        for _ in range(10):
            code = ''.join([str(random.randint(0, 9)) for _ in range(8)])
            codes.append(code)
        self.backup_codes = codes
        self.save(update_fields=['backup_codes'])
        return codes


class SocialAccount(models.Model):
    """
    Social media authentication accounts.
    """
    PROVIDER_CHOICES = [
        ('google', 'Google'),
        ('facebook', 'Facebook'),
        ('apple', 'Apple'),
        ('github', 'GitHub'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='social_accounts')
    
    # Social account details
    provider = models.CharField(max_length=20, choices=PROVIDER_CHOICES)
    uid = models.CharField(max_length=255)
    extra_data = models.JSONField(default=dict, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'social_accounts'
        verbose_name = 'Social Account'
        verbose_name_plural = 'Social Accounts'
        unique_together = ('provider', 'uid')
        indexes = [
            models.Index(fields=['user', 'provider'], name='social_user_provider_idx'),
            models.Index(fields=['provider', 'uid'], name='social_provider_uid_idx'),
            models.Index(fields=['is_active'], name='social_is_active_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.provider}"


class UserReferral(models.Model):
    """
    User referral system.
    """
    referrer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='referrals_made')
    referred = models.ForeignKey(User, on_delete=models.CASCADE, related_name='referral_received')
    
    # Referral details
    referral_code = models.CharField(max_length=20, unique=True)
    bonus_coins = models.IntegerField(default=0)
    is_completed = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_referrals'
        verbose_name = 'User Referral'
        verbose_name_plural = 'User Referrals'
        unique_together = ('referrer', 'referred')
        indexes = [
            models.Index(fields=['referral_code'], name='accounts_referral_code_idx'),
            models.Index(fields=['referrer', 'is_completed'], name='accounts_referrer_done_idx'),
            models.Index(fields=['created_at'], name='accounts_referral_created_idx'),
        ]
    
    def __str__(self):
        return f"{self.referrer.email} → {self.referred.email}"
