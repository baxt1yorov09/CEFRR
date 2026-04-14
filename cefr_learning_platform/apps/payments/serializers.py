"""
Serializers for payments and subscription system.
"""
from rest_framework import serializers
from django.utils import timezone
from django.contrib.auth import get_user_model
from .models import (
    Subscription, Payment, PromoCode, PromoCodeUsage, CoinPackage,
    CoinPurchase, UserReferral, UserReferralReward, UserActivityLog,
    RevenueAnalytics, SubscriptionUsage
)

User = get_user_model()


class SubscriptionSerializer(serializers.ModelSerializer):
    """Serializer for subscription."""
    plan_display = serializers.CharField(source='get_plan_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    billing_cycle_display = serializers.CharField(source='get_billing_cycle_display', read_only=True)
    is_active = serializers.ReadOnlyField()
    days_remaining = serializers.ReadOnlyField()
    is_trial_active = serializers.ReadOnlyField()
    
    class Meta:
        model = Subscription
        fields = [
            'id', 'user', 'plan', 'plan_display', 'status', 'status_display',
            'amount', 'currency', 'billing_cycle', 'billing_cycle_display',
            'start_date', 'end_date', 'next_billing_date', 'canceled_at',
            'auto_renew', 'discount_code', 'discount_amount', 'is_trial',
            'trial_end_date', 'is_active', 'days_remaining', 'is_trial_active',
            'metadata', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'start_date', 'end_date', 'next_billing_date']


class PaymentSerializer(serializers.ModelSerializer):
    """Serializer for payment transactions."""
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Payment
        fields = [
            'id', 'user', 'user_email', 'subscription', 'amount', 'currency',
            'payment_method', 'transaction_id', 'status', 'status_display',
            'invoice_number', 'invoice_url', 'gateway_response', 'metadata',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'transaction_id', 'invoice_number']


class PromoCodeSerializer(serializers.ModelSerializer):
    """Serializer for promotional codes."""
    discount_type_display = serializers.CharField(source='get_discount_type_display', read_only=True)
    is_valid = serializers.ReadOnlyField()
    remaining_uses = serializers.SerializerMethodField()
    
    class Meta:
        model = PromoCode
        fields = [
            'id', 'code', 'description', 'discount_type', 'discount_type_display',
            'discount_value', 'max_uses', 'current_uses', 'max_uses_per_user',
            'valid_from', 'valid_until', 'min_purchase_amount', 'applicable_plans',
            'is_active', 'is_valid', 'remaining_uses', 'created_at'
        ]
    
    def get_remaining_uses(self, obj):
        """Calculate remaining uses."""
        if obj.max_uses:
            return max(0, obj.max_uses - obj.current_uses)
        return None


class PromoCodeUsageSerializer(serializers.ModelSerializer):
    """Serializer for promo code usage."""
    promo_code_code = serializers.CharField(source='promo_code.code', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = PromoCodeUsage
        fields = [
            'id', 'promo_code', 'promo_code_code', 'user', 'user_email',
            'payment', 'discount_amount', 'used_at'
        ]


class CoinPackageSerializer(serializers.ModelSerializer):
    """Serializer for coin packages."""
    total_coins = serializers.ReadOnlyField()
    coins_per_dollar = serializers.ReadOnlyField()
    
    class Meta:
        model = CoinPackage
        fields = [
            'id', 'name', 'description', 'coins_amount', 'bonus_coins',
            'total_coins', 'price', 'currency', 'is_popular', 'is_best_value',
            'display_order', 'is_active', 'features', 'coins_per_dollar',
            'created_at', 'updated_at'
        ]


class CoinPurchaseSerializer(serializers.ModelSerializer):
    """Serializer for coin purchases."""
    package_name = serializers.CharField(source='package.name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    total_coins = serializers.ReadOnlyField()
    
    class Meta:
        model = CoinPurchase
        fields = [
            'id', 'user', 'user_email', 'package', 'package_name',
            'coins_purchased', 'bonus_coins', 'total_coins', 'amount_paid',
            'payment', 'created_at'
        ]
        read_only_fields = ['user']


class UserReferralSerializer(serializers.ModelSerializer):
    """Serializer for user referrals."""
    referrer_email = serializers.CharField(source='referrer.email', read_only=True)
    
    class Meta:
        model = UserReferral
        fields = [
            'id', 'referrer', 'referrer_email', 'referral_code', 'referral_link',
            'is_completed', 'completed_at', 'coins_rewarded',
            'subscription_reward_days', 'created_at'
        ]
        read_only_fields = ['referrer', 'referral_code', 'referral_link']


class UserReferralRewardSerializer(serializers.ModelSerializer):
    """Serializer for referral rewards."""
    referral_code = serializers.CharField(source='referral.referral_code', read_only=True)
    
    class Meta:
        model = UserReferralReward
        fields = [
            'id', 'referral', 'referral_code', 'reward_type', 'reward_value',
            'is_claimed', 'claimed_at', 'created_at'
        ]


class UserActivityLogSerializer(serializers.ModelSerializer):
    """Serializer for user activity logs."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = UserActivityLog
        fields = [
            'id', 'user', 'user_email', 'activity_type', 'description',
            'object_type', 'object_id', 'metadata', 'created_at'
        ]


class RevenueAnalyticsSerializer(serializers.ModelSerializer):
    """Serializer for revenue analytics."""
    class Meta:
        model = RevenueAnalytics
        fields = [
            'id', 'date', 'daily_revenue', 'active_subscriptions',
            'new_subscriptions', 'cancelled_subscriptions', 'churned_subscriptions',
            'monthly_revenue', 'cac', 'ltv', 'total_revenue',
            'created_at', 'updated_at'
        ]


class SubscriptionUsageSerializer(serializers.ModelSerializer):
    """Serializer for subscription usage."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    plan_display = serializers.CharField(source='subscription.get_plan_display', read_only=True)
    lesson_usage_percentage = serializers.ReadOnlyField()
    test_usage_percentage = serializers.ReadOnlyField()
    ai_usage_percentage = serializers.ReadOnlyField()
    storage_usage_percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = SubscriptionUsage
        fields = [
            'id', 'user', 'user_email', 'subscription', 'plan_display',
            'lessons_completed', 'tests_taken', 'ai_minutes_used', 'storage_used',
            'monthly_lesson_limit', 'monthly_test_limit', 'monthly_ai_minutes_limit',
            'monthly_storage_limit', 'lesson_usage_percentage', 'test_usage_percentage',
            'ai_usage_percentage', 'storage_usage_percentage', 'last_calculated',
            'created_at'
        ]


class CreateSubscriptionSerializer(serializers.Serializer):
    """Serializer for creating subscription."""
    plan = serializers.ChoiceField(choices=Subscription.PLAN_CHOICES)
    payment_method = serializers.CharField(max_length=50)
    promo_code = serializers.CharField(max_length=50, required=False, allow_blank=True)
    auto_renew = serializers.BooleanField(default=True)
    
    def validate_plan(self, value):
        """Validate plan selection."""
        if value == 'enterprise':
            raise serializers.ValidationError("Enterprise plan requires custom setup. Please contact sales.")
        return value


class UpdateSubscriptionSerializer(serializers.Serializer):
    """Serializer for updating subscription."""
    action = serializers.ChoiceField(choices=[
        ('upgrade', 'Upgrade'),
        ('downgrade', 'Downgrade'),
        ('pause', 'Pause'),
        ('resume', 'Resume'),
        ('cancel', 'Cancel')
    ])
    target_plan = serializers.ChoiceField(choices=Subscription.PLAN_CHOICES, required=False)
    pause_duration = serializers.IntegerField(min_value=1, max_value=90, required=False)
    cancellation_reason = serializers.CharField(max_length=500, required=False)
    
    def validate(self, attrs):
        """Validate update action."""
        action = attrs.get('action')
        
        if action in ['upgrade', 'downgrade'] and 'target_plan' not in attrs:
            raise serializers.ValidationError("Target plan is required for upgrade/downgrade.")
        
        if action == 'pause' and 'pause_duration' not in attrs:
            raise serializers.ValidationError("Pause duration is required for pause action.")
        
        if action == 'cancel' and 'cancellation_reason' not in attrs:
            raise serializers.ValidationError("Cancellation reason is required for cancel action.")
        
        return attrs


class PaymentMethodSerializer(serializers.Serializer):
    """Serializer for payment methods."""
    method_type = serializers.ChoiceField(choices=[
        ('card', 'Credit/Debit Card'),
        ('paypal', 'PayPal'),
        ('coins', 'Coins'),
        ('click', 'Click'),
        ('payme', 'Payme'),
        ('uzcard', 'Uzcard'),
    ])
    card_number = serializers.CharField(max_length=20, required=False)
    card_expiry = serializers.CharField(max_length=10, required=False)
    card_cvv = serializers.CharField(max_length=4, required=False)
    cardholder_name = serializers.CharField(max_length=100, required=False)
    paypal_email = serializers.EmailField(required=False)
    billing_address = serializers.DictField(required=False)
    
    def validate(self, attrs):
        """Validate payment method data."""
        method_type = attrs.get('method_type')
        
        if method_type == 'card':
            required_fields = ['card_number', 'card_expiry', 'card_cvv', 'cardholder_name']
            for field in required_fields:
                if field not in attrs:
                    raise serializers.ValidationError(f"{field} is required for card payments.")
        
        elif method_type == 'paypal':
            if 'paypal_email' not in attrs:
                raise serializers.ValidationError("PayPal email is required for PayPal payments.")
        
        return attrs


class BillingDetailsSerializer(serializers.Serializer):
    """Serializer for billing details."""
    name = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    country = serializers.CharField(max_length=100)
    address = serializers.CharField(max_length=500)
    city = serializers.CharField(max_length=100)
    zip_code = serializers.CharField(max_length=20)
    tax_id = serializers.CharField(max_length=50, required=False, allow_blank=True)


class CheckoutSerializer(serializers.Serializer):
    """Serializer for checkout process."""
    plan = serializers.ChoiceField(choices=Subscription.PLAN_CHOICES)
    billing_cycle = serializers.ChoiceField(choices=Subscription.BILLING_CYCLE_CHOICES)
    payment_method = PaymentMethodSerializer()
    billing_details = BillingDetailsSerializer()
    promo_code = serializers.CharField(max_length=50, required=False, allow_blank=True)
    auto_renew = serializers.BooleanField(default=True)
    agree_terms = serializers.BooleanField()
    
    def validate_agree_terms(self, value):
        """Validate terms agreement."""
        if not value:
            raise serializers.ValidationError("You must agree to the terms and conditions.")
        return value


class ApplyPromoCodeSerializer(serializers.Serializer):
    """Serializer for applying promo code."""
    code = serializers.CharField(max_length=50)
    plan = serializers.ChoiceField(choices=Subscription.PLAN_CHOICES)
    billing_cycle = serializers.ChoiceField(choices=Subscription.BILLING_CYCLE_CHOICES)
    
    def validate_code(self, value):
        """Validate promo code."""
        try:
            promo_code = PromoCode.objects.get(code=value.upper())
            if not promo_code.is_valid():
                raise serializers.ValidationError("Promo code is invalid or expired.")
            return value.upper()
        except PromoCode.DoesNotExist:
            raise serializers.ValidationError("Invalid promo code.")


class PurchaseCoinsSerializer(serializers.Serializer):
    """Serializer for purchasing coins."""
    package_id = serializers.IntegerField()
    payment_method = PaymentMethodSerializer()
    billing_details = BillingDetailsSerializer(required=False)
    
    def validate_package_id(self, value):
        """Validate coin package."""
        try:
            package = CoinPackage.objects.get(id=value, is_active=True)
            return value
        except CoinPackage.DoesNotExist:
            raise serializers.ValidationError("Invalid coin package.")


class ReferralSerializer(serializers.Serializer):
    """Serializer for referral operations."""
    action = serializers.ChoiceField(choices=[
        ('create', 'Create Referral Code'),
        ('share', 'Share Referral Link'),
        ('claim', 'Claim Referral Reward'),
    ])
    referral_code = serializers.CharField(max_length=20, required=False)
    email = serializers.EmailField(required=False)


class SubscriptionStatsSerializer(serializers.Serializer):
    """Serializer for subscription statistics."""
    total_subscriptions = serializers.IntegerField()
    active_subscriptions = serializers.IntegerField()
    new_subscriptions_this_month = serializers.IntegerField()
    cancelled_subscriptions_this_month = serializers.IntegerField()
    monthly_recurring_revenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    average_revenue_per_user = serializers.DecimalField(max_digits=10, decimal_places=2)
    churn_rate = serializers.FloatField()
    trial_conversions = serializers.IntegerField()
    upgrades_this_month = serializers.IntegerField()
    downgrades_this_month = serializers.IntegerField()


class PaymentStatsSerializer(serializers.Serializer):
    """Serializer for payment statistics."""
    total_payments = serializers.IntegerField()
    successful_payments = serializers.IntegerField()
    failed_payments = serializers.IntegerField()
    refunded_payments = serializers.IntegerField()
    total_revenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    average_payment_amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    payments_this_month = serializers.IntegerField()
    revenue_this_month = serializers.DecimalField(max_digits=12, decimal_places=2)


class CoinStatsSerializer(serializers.Serializer):
    """Serializer for coin statistics."""
    total_coins_sold = serializers.IntegerField()
    total_coin_revenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    average_coins_per_purchase = serializers.FloatField()
    most_popular_package = serializers.CharField()
    coin_purchases_this_month = serializers.IntegerField()
    coin_revenue_this_month = serializers.DecimalField(max_digits=12, decimal_places=2)


class ReferralStatsSerializer(serializers.Serializer):
    """Serializer for referral statistics."""
    total_referrals = serializers.IntegerField()
    completed_referrals = serializers.IntegerField()
    pending_referrals = serializers.IntegerField()
    conversion_rate = serializers.FloatField()
    total_coins_awarded = serializers.IntegerField()
    total_subscription_days_awarded = serializers.IntegerField()
    referrals_this_month = serializers.IntegerField()
