"""
Models for pricing and subscription system.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Subscription(models.Model):
    """Subscription plans and user subscriptions."""
    PLAN_CHOICES = [
        ('free', 'Free'),
        ('premium_monthly', 'Premium Monthly'),
        ('premium_annual', 'Premium Annual'),
        ('enterprise', 'Enterprise'),
    ]
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('paused', 'Paused'),
        ('canceled', 'Canceled'),
        ('expired', 'Expired'),
        ('suspended', 'Suspended'),
    ]
    
    BILLING_CYCLE_CHOICES = [
        ('monthly', 'Monthly'),
        ('yearly', 'Yearly'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='subscription')
    plan = models.CharField(max_length=20, choices=PLAN_CHOICES, default='free')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    
    # Pricing
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    billing_cycle = models.CharField(max_length=20, choices=BILLING_CYCLE_CHOICES, default='monthly')
    
    # Dates
    start_date = models.DateTimeField()
    end_date = models.DateTimeField(null=True, blank=True)
    next_billing_date = models.DateTimeField(null=True, blank=True)
    canceled_at = models.DateTimeField(null=True, blank=True)
    trial_end_date = models.DateTimeField(null=True, blank=True)
    
    # Auto-renewal
    auto_renew = models.BooleanField(default=True)
    
    # Discounts
    discount_code = models.CharField(max_length=50, blank=True)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    # Trial
    is_trial = models.BooleanField(default=False)
    trial_end_date = models.DateTimeField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'subscriptions'
        verbose_name = 'Subscription'
        verbose_name_plural = 'Subscriptions'
        indexes = [
            models.Index(fields=['user', 'status'], name='subscription_user_status_idx'),
            models.Index(fields=['plan', 'status'], name='subscription_plan_status_idx'),
            models.Index(fields=['start_date', 'end_date'], name='subscription_date_idx'),
            models.Index(fields=['auto_renew'], name='subscription_auto_renew_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.plan.title()} ({self.status})"
    
    @property
    def is_active(self):
        """Check if subscription is currently active."""
        if self.status == 'active':
            return self.end_date and self.end_date > timezone.now()
        return False
    
    @property
    def days_remaining(self):
        """Calculate days remaining in current billing period."""
        if self.end_date:
            delta = self.end_date - timezone.now()
            return max(0, delta.days)
        return None
    
    @property
    def is_trial_active(self):
        """Check if trial is currently active."""
        return self.is_trial and self.trial_end_date and self.trial_end_date > timezone.now()
    
    def activate_trial(self, days=14):
        """Activate trial period."""
        self.is_trial = True
        self.trial_end_date = timezone.now() + timezone.timedelta(days=days)
        self.start_date = timezone.now()
        self.end_date = self.trial_end_date
        self.status = 'active'
        self.save()
    
    def cancel(self):
        """Cancel subscription."""
        self.status = 'canceled'
        self.canceled_at = timezone.now()
        self.auto_renew = False
        self.save()
    
    def pause(self):
        """Pause subscription."""
        if self.status == 'active':
            self.status = 'paused'
            self.auto_renew = False
            self.save()
    
    def resume(self):
        """Resume paused subscription."""
        if self.status == 'paused':
            self.status = 'active'
            self.auto_renew = True
            self.save()


class Payment(models.Model):
    """Payment transactions."""
    PAYMENT_STATUS = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payments')
    subscription = models.ForeignKey(Subscription, on_delete=models.SET_NULL, null=True, related_name='payment')
    
    # Payment Details
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    payment_method = models.CharField(max_length=50)
    transaction_id = models.CharField(max_length=100, unique=True)
    
    # Status
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default='pending')
    
    # Invoice
    invoice_number = models.CharField(max_length=50, unique=True)
    invoice_url = models.URLField(blank=True)
    
    # Gateway Response
    gateway_response = models.JSONField(default=dict, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'payments'
        verbose_name = 'Payment'
        verbose_name_plural = 'Payments'
        indexes = [
            models.Index(fields=['user', 'status'], name='payment_user_status_idx'),
            models.Index(fields=['transaction_id'], name='payment_transaction_id_idx'),
            models.Index(fields=['created_at'], name='payment_created_at_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.transaction_id}"
    
    def mark_completed(self):
        """Mark payment as completed."""
        self.status = 'completed'
        self.save(update_fields=['status', 'updated_at'])
    
    def mark_failed(self, reason=""):
        """Mark payment as failed."""
        self.status = 'failed'
        self.gateway_response = {'error': reason}
        self.save(update_fields=['status', 'gateway_response', 'updated_at'])


class PromoCode(models.Model):
    """Promotional codes for discounts."""
    DISCOUNT_TYPES = [
        ('percentage', 'Percentage'),
        ('fixed', 'Fixed Amount'),
    ]
    
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField()
    
    discount_type = models.CharField(max_length=20, choices=DISCOUNT_TYPES)
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Usage limits
    max_uses = models.IntegerField(null=True, blank=True)
    current_uses = models.IntegerField(default=0)
    max_uses_per_user = models.IntegerField(default=1)
    
    # Validity
    valid_from = models.DateTimeField()
    valid_until = models.DateTimeField()
    
    # Restrictions
    min_purchase_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    applicable_plans = models.JSONField(default=list)
    
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'promo_codes'
        verbose_name = 'Promo Code'
        verbose_name_plural = 'Promo Codes'
        indexes = [
            models.Index(fields=['code'], name='promo_code_code_idx'),
            models.Index(fields=['is_active'], name='promo_code_is_active_idx'),
            models.Index(fields=['valid_from', 'valid_until'], name='promo_code_validity_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.code} - {self.description}"
    
    def is_valid(self):
        """Check if promo code is currently valid."""
        now = timezone.now()
        return (
            self.is_active and
            (not self.valid_from or self.valid_from <= now) and
            (not self.valid_until or self.valid_until > now) and
            (self.max_uses is None or self.current_uses < self.max_uses)
        )
    
    def use_code(self, user):
        """Use promo code."""
        if not self.is_valid():
            return False
        
        if self.max_uses and self.current_uses >= self.max_uses:
            return False
        
        if self.max_uses_per_user:
            user_usage_count = PromoCodeUsage.objects.filter(
                promo_code=self, user=user
            ).count()
            if user_usage_count >= self.max_uses_per_user:
                return False
        
        # Create usage record
        return PromoCodeUsage.objects.create(
            promo_code=self,
            user=user,
            discount_amount=self.get_discount_amount(0)
        )
    
    def get_discount_amount(self, amount):
        """Calculate discount amount for given amount."""
        if self.discount_type == 'percentage':
            return amount * (self.discount_value / 100)
        elif self.discount_type == 'fixed':
            return min(self.discount_value, amount)
        return 0


class PromoCodeUsage(models.Model):
    """Track promo code usage."""
    promo_code = models.ForeignKey(PromoCode, on_delete=models.CASCADE, related_name='usage')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='promo_usage')
    payment = models.ForeignKey(Payment, on_delete=models.CASCADE, null=True, blank=True)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2)
    used_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'promo_code_usage'
        verbose_name = 'Promo Code Usage'
        verbose_name_plural = 'Promo Code Usage'
        unique_together = ('promo_code', 'user', 'payment')
        indexes = [
            models.Index(fields=['promo_code', 'user'], name='promo_usage_code_user_idx'),
            models.Index(fields=['used_at'], name='promo_usage_used_at_idx'),
        ]
        ordering = ['-used_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.promo_code.code}"


class CoinPackage(models.Model):
    """Coin packages for purchase."""
    name = models.CharField(max_length=50)
    description = models.TextField(blank=True)
    coins_amount = models.IntegerField()
    bonus_coins = models.IntegerField(default=0)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    
    # Display options
    is_popular = models.BooleanField(default=False)
    is_best_value = models.BooleanField(default=False)
    display_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    # Metadata
    features = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'coin_packages'
        verbose_name = 'Coin Package'
        verbose_name_plural = 'Coin Packages'
        indexes = [
            models.Index(fields=['is_active', 'is_popular', 'display_order'], name='coin_pkg_active_popular_idx'),
            models.Index(fields=['created_at'], name='coin_pkg_created_at_idx'),
        ]
        ordering = ['display_order', '-created_at']
    
    def __str__(self):
        return f"{self.name} ({self.coins_amount} + {self.bonus_coins} coins)"
    
    @property
    def total_coins(self):
        """Calculate total coins including bonus."""
        return self.coins_amount + self.bonus_coins
    
    @property
    def coins_per_dollar(self):
        """Calculate coins per dollar ratio."""
        if self.price > 0:
            return self.total_coins / float(self.price)
        return 0


class CoinPurchase(models.Model):
    """User coin purchases."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='coin_purchases')
    package = models.ForeignKey(CoinPackage, on_delete=models.CASCADE, related_name='purchases')
    coins_purchased = models.IntegerField()
    bonus_coins = models.IntegerField(default=0)
    amount_paid = models.DecimalField(max_digits=10, decimal_places=2)
    payment = models.ForeignKey(Payment, on_delete=models.CASCADE, null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'coin_purchases'
        verbose_name = 'Coin Purchase'
        verbose_name_plural = 'Coin Purchases'
        indexes = [
            models.Index(fields=['user', 'created_at'], name='coin_purchase_user_created_idx'),
            models.Index(fields=['package'], name='coin_purchase_package_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.package.name}"
    
    @property
    def total_coins(self):
        """Calculate total coins received."""
        return self.coins_purchased + self.bonus_coins


class UserReferral(models.Model):
    """User referral tracking."""
    referrer = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='referrals_sent'
    )
    referral_code = models.CharField(max_length=20, unique=True)
    referral_link = models.URLField()
    
    # Status
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Rewards
    coins_rewarded = models.IntegerField(default=0)
    subscription_reward_days = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'payments_user_referrals'
        verbose_name = 'User Referral'
        verbose_name_plural = 'User Referrals'
        unique_together = ['referrer', 'referral_code']
        indexes = [
            models.Index(fields=['referrer', 'is_completed'], name='payments_referrer_done_idx'),
            models.Index(fields=['referral_code'], name='payments_referral_code_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.referrer.email} → {self.referral_code}"


class UserReferralReward(models.Model):
    """Rewards for successful referrals."""
    referral = models.ForeignKey(
        UserReferral, on_delete=models.CASCADE, related_name='rewards'
    )
    
    # Reward Details
    reward_type = models.CharField(
        max_length=20,
        choices=[
            ('coins', 'Coins'),
            ('subscription', 'Subscription Days'),
            ('badge', 'Badge'),
        ]
    )
    reward_value = models.IntegerField()
    is_claimed = models.BooleanField(default=False)
    claimed_at = models.DateTimeField(null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_referral_rewards'
        verbose_name = 'User Referral Reward'
        verbose_name_plural = 'User Referral Rewards'
        indexes = [
            models.Index(fields=['referral', 'reward_type'], name='reward_referral_type_idx'),
            models.Index(fields=['referral', 'is_claimed'], name='reward_referral_claimed_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.referral.referral_code} - {self.reward_type} ({self.reward_value})"


class UserActivityLog(models.Model):
    """Log of user activities for analytics."""
    ACTIVITY_TYPES = [
        ('subscription_created', 'Subscription Created'),
        ('subscription_updated', 'Subscription Updated'),
        ('subscription_cancelled', 'Subscription Cancelled'),
        ('payment_completed', 'Payment Completed'),
        ('payment_failed', 'Payment Failed'),
        ('payment_refunded', 'Payment Refunded'),
        ('promo_code_used', 'Promo Code Used'),
        ('coins_purchased', 'Coins Purchased'),
        ('referral_created', 'Referral Created'),
        ('referral_completed', 'Referral Completed'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payment_activity_logs')
    activity_type = models.CharField(max_length=50, choices=ACTIVITY_TYPES)
    description = models.CharField(max_length=500)
    
    # Related Object
    object_type = models.CharField(max_length=50, blank=True)
    object_id = models.IntegerField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'user_payment_activity_logs'
        verbose_name = 'User Activity Log'
        verbose_name_plural = 'User Activity Logs'
        indexes = [
            models.Index(fields=['user', 'activity_type', 'created_at'], name='activity_user_type_created_idx'),
            models.Index(fields=['object_type'], name='activity_object_type_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.activity_type}"


class RevenueAnalytics(models.Model):
    """Revenue analytics and insights."""
    date = models.DateField()
    
    # Daily Revenue
    daily_revenue = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    active_subscriptions = models.IntegerField(default=0)
    new_subscriptions = models.IntegerField(default=0)
    cancelled_subscriptions = models.IntegerField(default=0)
    churned_subscriptions = models.IntegerField(default=0)
    
    # Monthly Recurring Revenue (MRR)
    monthly_revenue = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # User Acquisition Cost
    cac = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    ltv = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Total Revenue
    total_revenue = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'revenue_analytics'
        verbose_name = 'Revenue Analytics'
        verbose_name_plural = 'Revenue Analytics'
        indexes = [
            models.Index(fields=['date'], name='revenue_date_idx'),
            models.Index(fields=['created_at'], name='revenue_created_at_idx'),
        ]
        ordering = ['-date']
    
    def __str__(self):
        return f"Revenue Analytics - {self.date}"


class SubscriptionUsage(models.Model):
    """Track subscription usage and limits."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='subscription_usage')
    subscription = models.ForeignKey(Subscription, on_delete=models.CASCADE, related_name='usage')
    
    # Usage Tracking
    lessons_completed = models.IntegerField(default=0)
    tests_taken = models.IntegerField(default=0)
    ai_minutes_used = models.IntegerField(default=0)
    storage_used = models.BigIntegerField(default=0)
    
    # Limits
    monthly_lesson_limit = models.IntegerField(default=100)
    monthly_test_limit = models.IntegerField(default=10)
    monthly_ai_minutes_limit = models.IntegerField(default=300)
    monthly_storage_limit = models.BigIntegerField(default=1073741824)  # 10GB
    
    # Timestamps
    last_calculated = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'subscription_usage'
        verbose_name = 'Subscription Usage'
        verbose_name_plural = 'Subscription Usage'
        indexes = [
            models.Index(fields=['user', 'subscription'], name='usage_user_subscription_idx'),
            models.Index(fields=['last_calculated'], name='usage_last_calculated_idx'),
        ]
    
    def __str__(self):
        return f"{self.user.email} - {self.subscription.plan.title} Usage"
    
    @property
    def lesson_usage_percentage(self):
        """Calculate lesson usage percentage."""
        if self.monthly_lesson_limit > 0:
            return min(100, (self.lessons_completed / self.monthly_lesson_limit) * 100)
        return 0
    
    @property
    def test_usage_percentage(self):
        """Calculate test usage percentage."""
        if self.monthly_test_limit > 0:
            return min(100, (self.tests_taken / self.monthly_test_limit) * 100)
        return 0
    
    @property
    def ai_usage_percentage(self):
        """Calculate AI usage percentage."""
        if self.monthly_ai_minutes_limit > 0:
            return min(100, (self.ai_minutes_used / self.monthly_ai_minutes_limit) * 100)
        return 0
    
    @property
    def storage_usage_percentage(self):
        """Calculate storage usage percentage."""
        if self.monthly_storage_limit > 0:
            return min(100, (self.storage_used / self.monthly_storage_limit) * 100)
        return 0
