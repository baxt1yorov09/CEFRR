"""
Admin configuration for payments app.
"""
from django.contrib import admin
from .models import (
    Subscription, Payment, PromoCode, PromoCodeUsage, CoinPackage,
    CoinPurchase, UserReferral, UserReferralReward, UserActivityLog,
    RevenueAnalytics, SubscriptionUsage
)


@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    """Subscription admin."""
    list_display = ['user', 'plan', 'status', 'amount', 'currency', 'auto_renew', 'start_date', 'end_date']
    list_filter = ['plan', 'status', 'billing_cycle', 'auto_renew', 'created_at']
    search_fields = ['user__email', 'discount_code']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('user', 'plan', 'status', 'amount', 'currency', 'billing_cycle')
        }),
        ('Dates', {
            'fields': ('start_date', 'end_date', 'next_billing_date', 'canceled_at', 'trial_end_date')
        }),
        ('Settings', {
            'fields': ('auto_renew', 'discount_code', 'discount_amount', 'is_trial')
        }),
        ('Metadata', {
            'fields': ('metadata',)
        }),
    )


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    """Payment admin."""
    list_display = ['user', 'subscription', 'amount', 'currency', 'payment_method', 'status', 'created_at']
    list_filter = ['status', 'payment_method', 'created_at']
    search_fields = ['user__email', 'transaction_id', 'invoice_number']
    raw_id_fields = ['user', 'subscription']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('user', 'subscription', 'amount', 'currency', 'payment_method', 'transaction_id')
        }),
        ('Status', {
            'fields': ('status',)
        }),
        ('Invoice', {
            'fields': ('invoice_number', 'invoice_url')
        }),
        ('Response', {
            'fields': ('gateway_response', 'metadata')
        }),
    )


@admin.register(PromoCode)
class PromoCodeAdmin(admin.ModelAdmin):
    """Promo code admin."""
    list_display = ['code', 'description', 'discount_type', 'discount_value', 'max_uses', 'current_uses', 'is_active']
    list_filter = ['discount_type', 'is_active', 'valid_from', 'valid_until']
    search_fields = ['code', 'description']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('code', 'description', 'discount_type', 'discount_value')
        }),
        ('Usage Limits', {
            'fields': ('max_uses', 'current_uses', 'max_uses_per_user')
        }),
        ('Validity', {
            'fields': ('valid_from', 'valid_until')
        }),
        ('Restrictions', {
            'fields': ('min_purchase_amount', 'applicable_plans', 'is_active')
        }),
    )


@admin.register(PromoCodeUsage)
class PromoCodeUsageAdmin(admin.ModelAdmin):
    """Promo code usage admin."""
    list_display = ['promo_code', 'user', 'payment', 'discount_amount', 'used_at']
    list_filter = ['used_at', 'promo_code']
    search_fields = ['promo_code__code', 'user__email']
    raw_id_fields = ['promo_code', 'user', 'payment']
    date_hierarchy = 'used_at'


@admin.register(CoinPackage)
class CoinPackageAdmin(admin.ModelAdmin):
    """Coin package admin."""
    list_display = ['name', 'coins_amount', 'bonus_coins', 'price', 'currency', 'is_popular', 'is_best_value', 'is_active']
    list_filter = ['is_active', 'is_popular', 'is_best_value', 'created_at']
    search_fields = ['name', 'description']
    list_editable = ['is_popular', 'is_best_value', 'is_active']
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'description', 'coins_amount', 'bonus_coins', 'price', 'currency')
        }),
        ('Display', {
            'fields': ('is_popular', 'is_best_value', 'display_order', 'is_active')
        }),
        ('Features', {
            'fields': ('features',)
        }),
    )


@admin.register(CoinPurchase)
class CoinPurchaseAdmin(admin.ModelAdmin):
    """Coin purchase admin."""
    list_display = ['user', 'package', 'coins_purchased', 'bonus_coins', 'amount_paid', 'created_at']
    list_filter = ['created_at', 'package']
    search_fields = ['user__email', 'package__name']
    raw_id_fields = ['user', 'package', 'payment']
    date_hierarchy = 'created_at'


@admin.register(UserReferral)
class UserReferralAdmin(admin.ModelAdmin):
    """User referral admin."""
    list_display = ['referrer', 'referral_code', 'is_completed', 'completed_at', 'coins_rewarded', 'created_at']
    list_filter = ['is_completed', 'created_at']
    search_fields = ['referrer__email', 'referral_code']
    raw_id_fields = ['referrer']
    date_hierarchy = 'created_at'


@admin.register(UserReferralReward)
class UserReferralRewardAdmin(admin.ModelAdmin):
    """User referral reward admin."""
    list_display = ['referral', 'reward_type', 'reward_value', 'is_claimed', 'claimed_at', 'created_at']
    list_filter = ['reward_type', 'is_claimed', 'created_at']
    search_fields = ['referral__referral_code']
    raw_id_fields = ['referral']
    date_hierarchy = 'created_at'


@admin.register(UserActivityLog)
class UserActivityLogAdmin(admin.ModelAdmin):
    """User activity log admin."""
    list_display = ['user', 'activity_type', 'description', 'object_type', 'created_at']
    list_filter = ['activity_type', 'object_type', 'created_at']
    search_fields = ['user__email', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(RevenueAnalytics)
class RevenueAnalyticsAdmin(admin.ModelAdmin):
    """Revenue analytics admin."""
    list_display = ['date', 'daily_revenue', 'active_subscriptions', 'new_subscriptions', 'cancelled_subscriptions', 'monthly_revenue']
    list_filter = ['date']
    search_fields = ['date']
    date_hierarchy = 'date'


@admin.register(SubscriptionUsage)
class SubscriptionUsageAdmin(admin.ModelAdmin):
    """Subscription usage admin."""
    list_display = ['user', 'subscription', 'lessons_completed', 'tests_taken', 'ai_minutes_used', 'last_calculated']
    list_filter = ['last_calculated', 'subscription__plan']
    search_fields = ['user__email']
    raw_id_fields = ['user', 'subscription']
    date_hierarchy = 'last_calculated'
    
    fieldsets = (
        ('User Info', {
            'fields': ('user', 'subscription')
        }),
        ('Usage', {
            'fields': ('lessons_completed', 'tests_taken', 'ai_minutes_used', 'storage_used')
        }),
        ('Limits', {
            'fields': ('monthly_lesson_limit', 'monthly_test_limit', 'monthly_ai_minutes_limit', 'monthly_storage_limit')
        }),
    )
