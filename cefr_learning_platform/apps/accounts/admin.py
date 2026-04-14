"""
Admin configuration for accounts app.
"""
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.translation import gettext_lazy as _
from .models import (
    User, UserProfile, UserGoal, UserActivity, CoinTransaction, XPTransaction,
    PlacementTest, OnboardingStep, EmailVerification, LoginHistory, UserSession,
    PasswordReset, TwoFactorAuth, SocialAccount, UserReferral
)


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Custom User admin."""
    list_display = ['email', 'username', 'role', 'current_level', 'coins', 'xp_points', 'is_premium', 'is_verified']
    list_filter = ['role', 'current_level', 'is_premium', 'is_verified', 'is_active', 'date_joined']
    search_fields = ['email', 'username', 'first_name', 'last_name']
    ordering = ['-date_joined']
    
    fieldsets = (
        (None, {'fields': ('email', 'username', 'password')}),
        (_('Personal info'), {'fields': ('first_name', 'last_name', 'date_of_birth', 'phone', 'country', 'city', 'avatar', 'bio')}),
        (_('Learning Profile'), {'fields': ('role', 'current_level', 'target_level', 'daily_goal_minutes')}),
        (_('Skill Scores'), {'fields': ('grammar_score', 'vocabulary_score', 'reading_score', 'writing_score', 'listening_score', 'speaking_score')}),
        (_('Gamification'), {'fields': ('coins', 'xp_points', 'current_streak', 'longest_streak')}),
        (_('Subscription'), {'fields': ('is_premium', 'premium_until')}),
        (_('Preferences'), {'fields': ('notification_enabled', 'email_notifications', 'dark_mode', 'interface_language')}),
        (_('Status'), {'fields': ('is_active', 'is_verified', 'is_staff', 'is_superuser')}),
        (_('Important dates'), {'fields': ('last_login', 'date_joined', 'last_activity')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'username', 'password1', 'password2'),
        }),
    )
    
    readonly_fields = ['date_joined', 'last_login', 'last_activity']


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    """User Profile admin."""
    list_display = ['user', 'learning_style', 'timezone', 'profile_visibility']
    list_filter = ['learning_style', 'profile_visibility', 'timezone']
    search_fields = ['user__email', 'user__username']
    raw_id_fields = ['user']


@admin.register(UserGoal)
class UserGoalAdmin(admin.ModelAdmin):
    """User Goal admin."""
    list_display = ['user', 'goal_type', 'target_value', 'target_date', 'current_progress', 'is_completed']
    list_filter = ['goal_type', 'is_completed', 'is_active', 'target_date']
    search_fields = ['user__email', 'target_value']
    raw_id_fields = ['user']
    date_hierarchy = 'target_date'


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    """User Activity admin."""
    list_display = ['user', 'activity_type', 'content_title', 'duration_seconds', 'coins_earned', 'created_at']
    list_filter = ['activity_type', 'date', 'created_at']
    search_fields = ['user__email', 'content_title']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related('user')


@admin.register(CoinTransaction)
class CoinTransactionAdmin(admin.ModelAdmin):
    """Coin Transaction admin."""
    list_display = ['user', 'transaction_type', 'amount', 'description', 'balance_after', 'created_at']
    list_filter = ['transaction_type', 'created_at']
    search_fields = ['user__email', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(PlacementTest)
class PlacementTestAdmin(admin.ModelAdmin):
    """Placement Test admin."""
    list_display = ['user', 'level_assigned', 'total_score', 'test_duration_minutes', 'questions_answered', 'completed_at']
    list_filter = ['level_assigned', 'completed_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'started_at'
    
    fieldsets = (
        ('Test Results', {
            'fields': ('user', 'level_assigned', 'total_score', 'test_duration_minutes')
        }),
        ('Skill Scores', {
            'fields': ('grammar_score', 'vocabulary_score', 'reading_score', 'listening_score', 'speaking_score', 'writing_score')
        }),
        ('Test Details', {
            'fields': ('questions_answered', 'questions_correct', 'strengths', 'weaknesses', 'recommended_study_plan')
        }),
        ('Timestamps', {
            'fields': ('started_at', 'completed_at')
        }),
    )


@admin.register(OnboardingStep)
class OnboardingStepAdmin(admin.ModelAdmin):
    """Onboarding Step admin."""
    list_display = ['user', 'step_number', 'step_name', 'is_completed', 'time_spent_seconds', 'completed_at']
    list_filter = ['step_number', 'is_completed']
    search_fields = ['user__email', 'step_name']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    ordering = ['user', 'step_number']


@admin.register(EmailVerification)
class EmailVerificationAdmin(admin.ModelAdmin):
    """Email Verification admin."""
    list_display = ['user', 'token', 'is_verified', 'attempts', 'created_at', 'expires_at']
    list_filter = ['is_verified', 'created_at', 'expires_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(LoginHistory)
class LoginHistoryAdmin(admin.ModelAdmin):
    """Login History admin."""
    list_display = ['user', 'ip_address', 'is_successful', 'device_type', 'browser', 'created_at']
    list_filter = ['is_successful', 'device_type', 'created_at']
    search_fields = ['user__email', 'ip_address']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
    ordering = ['-created_at']


@admin.register(UserSession)
class UserSessionAdmin(admin.ModelAdmin):
    """User Session admin."""
    list_display = ['user', 'session_key', 'ip_address', 'is_active', 'last_activity', 'created_at', 'expires_at']
    list_filter = ['is_active', 'created_at', 'expires_at']
    search_fields = ['user__email', 'session_key']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(PasswordReset)
class PasswordResetAdmin(admin.ModelAdmin):
    """Password Reset admin."""
    list_display = ['user', 'token', 'is_used', 'created_at', 'expires_at', 'used_at']
    list_filter = ['is_used', 'created_at', 'expires_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(TwoFactorAuth)
class TwoFactorAuthAdmin(admin.ModelAdmin):
    """Two Factor Auth admin."""
    list_display = ['user', 'is_enabled', 'last_verification', 'created_at']
    list_filter = ['is_enabled', 'created_at']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(SocialAccount)
class SocialAccountAdmin(admin.ModelAdmin):
    """Social Account admin."""
    list_display = ['user', 'provider', 'uid', 'is_active', 'created_at']
    list_filter = ['provider', 'is_active', 'created_at']
    search_fields = ['user__email', 'uid']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserReferral)
class UserReferralAdmin(admin.ModelAdmin):
    """User Referral admin."""
    list_display = ['referrer', 'referred', 'referral_code', 'bonus_coins', 'is_completed', 'created_at']
    list_filter = ['is_completed', 'created_at']
    search_fields = ['referrer__email', 'referred__email', 'referral_code']
    raw_id_fields = ['referrer', 'referred']
    date_hierarchy = 'created_at'


@admin.register(XPTransaction)
class XPTransactionAdmin(admin.ModelAdmin):
    """XP Transaction admin."""
    list_display = ['user', 'amount', 'description', 'balance_after', 'created_at']
    list_filter = ['created_at']
    search_fields = ['user__email', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
