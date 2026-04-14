"""
Models for gamification system - coins, XP, badges, streaks, leaderboards.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class UserStats(models.Model):
    """User statistics and gamification data."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='gamification_stats')
    
    # XP & Level
    total_xp = models.IntegerField(default=0)
    current_level = models.IntegerField(default=1)
    xp_to_next_level = models.IntegerField(default=100)
    
    # Coins
    total_coins_earned = models.IntegerField(default=0)
    total_coins_spent = models.IntegerField(default=0)
    current_coins = models.IntegerField(default=0)
    
    # Streaks
    current_streak = models.IntegerField(default=0)
    longest_streak = models.IntegerField(default=0)
    total_active_days = models.IntegerField(default=0)
    streak_freeze_count = models.IntegerField(default=0)
    last_activity_date = models.DateField(auto_now=True)
    
    # Activity Tracking
    lessons_completed = models.IntegerField(default=0)
    tests_passed = models.IntegerField(default=0)
    books_read = models.IntegerField(default=0)
    movies_watched = models.IntegerField(default=0)
    words_learned = models.IntegerField(default=0)
    total_study_minutes = models.IntegerField(default=0)
    
    # Social Stats
    friends_count = models.IntegerField(default=0)
    forum_posts = models.IntegerField(default=0)
    helpful_answers = models.IntegerField(default=0)
    challenges_won = models.IntegerField(default=0)
    challenges_lost = models.IntegerField(default=0)
    
    # Leaderboard Stats
    global_rank = models.IntegerField(null=True, blank=True)
    country_rank = models.IntegerField(null=True, blank=True)
    level_rank = models.IntegerField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'gamification_user_stats'
        verbose_name = 'User Stats'
        verbose_name_plural = 'User Stats'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['current_level']),
            models.Index(fields=['current_streak']),
            models.Index(fields=['total_xp']),
            models.Index(fields=['current_coins']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - Level {self.current_level} ({self.total_xp} XP)"
    
    def add_xp(self, amount, reason=""):
        """Add XP and check for level up."""
        self.total_xp += amount
        self.check_level_up()
        self.save(update_fields=['total_xp', 'current_level', 'xp_to_next_level', 'updated_at'])
        
        # Create transaction record
        XPTransaction.objects.create(
            user=self.user,
            amount=amount,
            reason=reason,
            balance_after=self.total_xp
        )
    
    def check_level_up(self):
        """Check and update level based on XP."""
        while self.total_xp >= self.xp_to_next_level:
            self.total_xp -= self.xp_to_next_level
            self.current_level += 1
            self.xp_to_next_level = self.calculate_xp_for_next_level()
            
            # Award level up bonus
            self.add_coins(10 * self.current_level, f"Level {self.current_level} bonus")
            
            # Check for level badges
            self.check_level_badges()
    
    def calculate_xp_for_next_level(self):
        """Calculate XP required for next level."""
        return int(100 * (1.2 ** (self.current_level - 1)))
    
    def add_coins(self, amount, reason=""):
        """Add coins to user balance."""
        self.current_coins += amount
        self.total_coins_earned += amount
        self.save(update_fields=['current_coins', 'total_coins_earned', 'updated_at'])
        
        # Create transaction record
        CoinTransaction.objects.create(
            user=self.user,
            transaction_type='earn',
            amount=amount,
            description=reason,
            balance_after=self.current_coins
        )
    
    def spend_coins(self, amount, reason=""):
        """Spend coins from user balance."""
        if self.current_coins >= amount:
            self.current_coins -= amount
            self.total_coins_spent += amount
            self.save(update_fields=['current_coins', 'total_coins_spent', 'updated_at'])
            
            # Create transaction record
            CoinTransaction.objects.create(
                user=self.user,
                transaction_type='spend',
                amount=-amount,
                description=reason,
                balance_after=self.current_coins
            )
            return True
        return False
    
    def update_streak(self):
        """Update daily streak."""
        today = timezone.now().date()
        
        if self.last_activity_date == today - timezone.timedelta(days=1):
            # Continue streak
            self.current_streak += 1
            self.total_active_days += 1
            
            # Award streak bonuses
            if self.current_streak == 7:
                self.add_coins(50, "7-day streak bonus")
                self.award_badge('consistent_7')
            elif self.current_streak == 14:
                self.add_coins(100, "14-day streak bonus")
                self.award_badge('dedicated_30')
            elif self.current_streak == 30:
                self.add_coins(200, "30-day streak bonus")
                self.award_badge('unstoppable_90')
            
        elif self.last_activity_date < today - timezone.timedelta(days=1):
            # Streak broken
            if self.streak_freeze_count > 0:
                self.streak_freeze_count -= 1
            else:
                self.current_streak = 0
            
            self.total_active_days += 1
        
        self.last_activity_date = today
        
        if self.current_streak > self.longest_streak:
            self.longest_streak = self.current_streak
        
        self.save(update_fields=['current_streak', 'longest_streak', 'total_active_days', 
                               'streak_freeze_count', 'last_activity_date', 'updated_at'])
    
    def award_badge(self, badge_code):
        """Award a badge to the user."""
        try:
            badge = Badge.objects.get(code=badge_code)
            UserBadge.objects.get_or_create(
                user=self.user,
                badge=badge
            )
            return True
        except Badge.DoesNotExist:
            return False
    
    def check_level_badges(self):
        """Check and award level-based badges."""
        if self.current_level >= 5:
            self.award_badge('level_5')
        if self.current_level >= 10:
            self.award_badge('level_10')
        if self.current_level >= 15:
            self.award_badge('level_15')
        if self.current_level >= 20:
            self.award_badge('level_20')


class Badge(models.Model):
    """Achievement badges."""
    CATEGORY_CHOICES = [
        ('learning', 'Learning'),
        ('test', 'Test'),
        ('social', 'Social'),
        ('streak', 'Streak'),
        ('special', 'Special'),
        ('rare', 'Rare'),
        ('level', 'Level'),
    ]
    
    RARITY_CHOICES = [
        ('common', 'Common'),
        ('uncommon', 'Uncommon'),
        ('rare', 'Rare'),
        ('epic', 'Epic'),
        ('legendary', 'Legendary'),
    ]
    
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    rarity = models.CharField(max_length=20, choices=RARITY_CHOICES, default='common')
    icon = models.CharField(max_length=100, default='🏆')
    
    # Requirements
    requirement_type = models.CharField(max_length=50)
    requirement_value = models.IntegerField()
    
    # Rewards
    coin_reward = models.IntegerField(default=0)
    xp_reward = models.IntegerField(default=0)
    
    # Display
    is_active = models.BooleanField(default=True)
    is_hidden = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'badges'
        verbose_name = 'Badge'
        verbose_name_plural = 'Badges'
        indexes = [
            models.Index(fields=['category']),
            models.Index(fields=['rarity']),
            models.Index(fields=['is_active']),
        ]
        ordering = ['category', 'rarity', 'name']
    
    def __str__(self):
        return f"{self.icon} {self.name}"


class UserBadge(models.Model):
    """User's earned badges."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='badges')
    badge = models.ForeignKey(Badge, on_delete=models.CASCADE)
    earned_at = models.DateTimeField(auto_now_add=True)
    is_showcased = models.BooleanField(default=False)
    
    class Meta:
        db_table = 'user_badges'
        verbose_name = 'User Badge'
        verbose_name_plural = 'User Badges'
        unique_together = ['user', 'badge']
        indexes = [
            models.Index(fields=['user', 'earned_at']),
            models.Index(fields=['badge']),
        ]
        ordering = ['-earned_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.badge.name}"


class DailyGoal(models.Model):
    """Daily goals for users."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='gamification_daily_goals')
    date = models.DateField()
    
    # Goals
    study_minutes_goal = models.IntegerField(default=30)
    study_minutes_achieved = models.IntegerField(default=0)
    
    new_words_goal = models.IntegerField(default=10)
    new_words_achieved = models.IntegerField(default=0)
    
    tests_goal = models.IntegerField(default=1)
    tests_achieved = models.IntegerField(default=0)
    
    lessons_goal = models.IntegerField(default=2)
    lessons_achieved = models.IntegerField(default=0)
    
    movies_goal = models.IntegerField(default=0)
    movies_achieved = models.IntegerField(default=0)
    
    speaking_goal = models.IntegerField(default=15)
    speaking_achieved = models.IntegerField(default=0)
    
    # Status
    is_completed = models.BooleanField(default=False)
    completion_reward_given = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'gamification_daily_goals'
        verbose_name = 'Daily Goal'
        verbose_name_plural = 'Daily Goals'
        unique_together = ['user', 'date']
        indexes = [
            models.Index(fields=['user', 'date']),
            models.Index(fields=['date']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.date}"
    
    def update_progress(self, goal_type, amount):
        """Update progress for a specific goal type."""
        if goal_type == 'study_minutes':
            self.study_minutes_achieved = min(self.study_minutes_achieved + amount, 999)
        elif goal_type == 'new_words':
            self.new_words_achieved = min(self.new_words_achieved + amount, 999)
        elif goal_type == 'tests':
            self.tests_achieved = min(self.tests_achieved + amount, 99)
        elif goal_type == 'lessons':
            self.lessons_achieved = min(self.lessons_achieved + amount, 99)
        elif goal_type == 'movies':
            self.movies_achieved = min(self.movies_achieved + amount, 99)
        elif goal_type == 'speaking':
            self.speaking_achieved = min(self.speaking_achieved + amount, 999)
        
        self.check_completion()
        self.save()
    
    def check_completion(self):
        """Check if all goals are completed."""
        goals_completed = 0
        total_goals = 0
        
        if self.study_minutes_goal > 0:
            total_goals += 1
            if self.study_minutes_achieved >= self.study_minutes_goal:
                goals_completed += 1
        
        if self.new_words_goal > 0:
            total_goals += 1
            if self.new_words_achieved >= self.new_words_goal:
                goals_completed += 1
        
        if self.tests_goal > 0:
            total_goals += 1
            if self.tests_achieved >= self.tests_goal:
                goals_completed += 1
        
        if self.lessons_goal > 0:
            total_goals += 1
            if self.lessons_achieved >= self.lessons_goal:
                goals_completed += 1
        
        if self.movies_goal > 0:
            total_goals += 1
            if self.movies_achieved >= self.movies_goal:
                goals_completed += 1
        
        if self.speaking_goal > 0:
            total_goals += 1
            if self.speaking_achieved >= self.speaking_goal:
                goals_completed += 1
        
        # All goals completed
        if goals_completed == total_goals and total_goals > 0:
            self.is_completed = True
            
            # Award completion reward if not already given
            if not self.completion_reward_given:
                stats, created = UserStats.objects.get_or_create(user=self.user)
                stats.add_coins(50, "Daily goals completed")
                self.completion_reward_given = True
        else:
            self.is_completed = False


class CoinTransaction(models.Model):
    """Coin transaction records."""
    TRANSACTION_TYPES = [
        ('earn', 'Earned'),
        ('spend', 'Spent'),
        ('bonus', 'Bonus'),
        ('refund', 'Refund'),
        ('penalty', 'Penalty'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='gamification_coin_transactions')
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    amount = models.IntegerField()
    description = models.CharField(max_length=200)
    balance_after = models.IntegerField()
    
    # Related object (optional)
    related_object_type = models.CharField(max_length=50, blank=True)
    related_object_id = models.IntegerField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'gamification_coin_transactions'
        verbose_name = 'Coin Transaction'
        verbose_name_plural = 'Coin Transactions'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['transaction_type']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email}: {self.transaction_type} {self.amount} coins"


class XPTransaction(models.Model):
    """XP transaction records."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='gamification_xp_transactions')
    amount = models.IntegerField()
    reason = models.CharField(max_length=200)
    balance_after = models.IntegerField()
    
    # Related object (optional)
    related_object_type = models.CharField(max_length=50, blank=True)
    related_object_id = models.IntegerField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'gamification_xp_transactions'
        verbose_name = 'XP Transaction'
        verbose_name_plural = 'XP Transactions'
        indexes = [
            models.Index(fields=['user', 'created_at']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email}: +{self.amount} XP"


class Leaderboard(models.Model):
    """Leaderboard entries."""
    LEADERBOARD_TYPES = [
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
        ('monthly', 'Monthly'),
        ('all_time', 'All Time'),
        ('country', 'Country'),
        ('level', 'Level'),
    ]
    
    METRICS = [
        ('xp', 'XP'),
        ('coins', 'Coins'),
        ('streak', 'Streak'),
        ('lessons', 'Lessons'),
        ('tests', 'Tests'),
        ('words', 'Words'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='gamification_leaderboard_entries')
    leaderboard_type = models.CharField(max_length=20, choices=LEADERBOARD_TYPES)
    metric = models.CharField(max_length=20, choices=METRICS)
    
    # Ranking
    rank = models.IntegerField()
    score = models.IntegerField()
    previous_rank = models.IntegerField(null=True, blank=True)
    
    # Period
    period_start = models.DateTimeField()
    period_end = models.DateTimeField()
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'leaderboards'
        verbose_name = 'Leaderboard'
        verbose_name_plural = 'Leaderboards'
        unique_together = ['user', 'leaderboard_type', 'metric', 'period_start']
        indexes = [
            models.Index(fields=['leaderboard_type', 'metric', 'rank']),
            models.Index(fields=['user', 'leaderboard_type']),
            models.Index(fields=['period_start', 'period_end']),
        ]
        ordering = ['leaderboard_type', 'metric', 'rank']
    
    def __str__(self):
        return f"{self.user.email} - {self.leaderboard_type} {self.metric} #{self.rank}"


class Reward(models.Model):
    """Rewards that can be purchased with coins."""
    REWARD_TYPES = [
        ('content', 'Premium Content'),
        ('feature', 'Feature'),
        ('customization', 'Customization'),
        ('certificate', 'Certificate'),
        ('boost', 'Boost'),
    ]
    
    name = models.CharField(max_length=200)
    description = models.TextField()
    reward_type = models.CharField(max_length=20, choices=REWARD_TYPES)
    
    # Cost
    coin_cost = models.IntegerField()
    
    # Duration (for temporary features)
    duration_days = models.IntegerField(null=True, blank=True)
    
    # What it unlocks
    unlocks = models.JSONField(default=dict, blank=True)
    
    # Limits
    max_purchases = models.IntegerField(null=True, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Display
    icon = models.CharField(max_length=100, blank=True)
    image = models.ImageField(upload_to='rewards/', null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'rewards'
        verbose_name = 'Reward'
        verbose_name_plural = 'Rewards'
        indexes = [
            models.Index(fields=['reward_type']),
            models.Index(fields=['is_active']),
            models.Index(fields=['is_featured']),
        ]
        ordering = ['reward_type', 'coin_cost']
    
    def __str__(self):
        return f"{self.name} ({self.coin_cost} coins)"


class UserRewardPurchase(models.Model):
    """User's reward purchases."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reward_purchases')
    reward = models.ForeignKey(Reward, on_delete=models.CASCADE)
    
    # Purchase details
    coins_spent = models.IntegerField()
    purchase_data = models.JSONField(default=dict, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    purchased_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_reward_purchases'
        verbose_name = 'User Reward Purchase'
        verbose_name_plural = 'User Reward Purchases'
        indexes = [
            models.Index(fields=['user', 'purchased_at']),
            models.Index(fields=['reward']),
            models.Index(fields=['is_active', 'expires_at']),
        ]
        ordering = ['-purchased_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.reward.name}"


class StreakFreeze(models.Model):
    """Streak freeze items."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='streak_freezes')
    
    # Freeze details
    freeze_date = models.DateField()
    reason = models.CharField(max_length=200, blank=True)
    
    # Source
    source = models.CharField(max_length=50)  # 'badge', 'purchase', 'bonus'
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'streak_freezes'
        verbose_name = 'Streak Freeze'
        verbose_name_plural = 'Streak Freezes'
        unique_together = ['user', 'freeze_date']
        indexes = [
            models.Index(fields=['user', 'freeze_date']),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.freeze_date}"
