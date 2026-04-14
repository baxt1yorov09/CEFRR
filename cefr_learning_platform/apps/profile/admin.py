"""
Admin configuration for profile and settings app.
"""
from django.contrib import admin
from .models import (
    UserProfile, UserSettings, UserGoal, UserSession, ConnectedAccount,
    UserActivityLog, UserStorage, UserSubscription
)


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    """User Profile admin."""
    list_display = ['user', 'full_name', 'current_level', 'country', 'profile_visibility']
    list_filter = ['current_level', 'profile_visibility', 'country', 'gender']
    search_fields = ['user__email', 'first_name', 'last_name', 'bio']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserSettings)
class UserSettingsAdmin(admin.ModelAdmin):
    """User Settings admin."""
    list_display = ['user', 'theme', 'interface_language', 'email_notifications', 'push_notifications']
    list_filter = ['theme', 'interface_language', 'email_notifications', 'push_notifications']
    search_fields = ['user__email']
    raw_id_fields = ['user']


@admin.register(UserGoal)
class UserGoalAdmin(admin.ModelAdmin):
    """User Goal admin."""
    list_display = ['user', 'goal_type', 'title', 'target_value', 'status', 'target_date']
    list_filter = ['goal_type', 'status', 'target_date']
    search_fields = ['user__email', 'title', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'target_date'


@admin.register(UserSession)
class UserSessionAdmin(admin.ModelAdmin):
    """User Session admin."""
    list_display = ['user', 'device_type', 'device_name', 'is_active', 'last_activity']
    list_filter = ['device_type', 'is_active', 'created_at']
    search_fields = ['user__email', 'device_name', 'platform']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(ConnectedAccount)
class ConnectedAccountAdmin(admin.ModelAdmin):
    """Connected Account admin."""
    list_display = ['user', 'provider', 'email', 'is_active', 'is_verified']
    list_filter = ['provider', 'is_active', 'is_verified', 'created_at']
    search_fields = ['user__email', 'email', 'name']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserActivityLog)
class UserActivityLogAdmin(admin.ModelAdmin):
    """User Activity Log admin."""
    list_display = ['user', 'activity_type', 'description', 'ip_address', 'created_at']
    list_filter = ['activity_type', 'created_at']
    search_fields = ['user__email', 'description']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(UserStorage)
class UserStorageAdmin(admin.ModelAdmin):
    """User Storage admin."""
    list_display = ['user', 'used_storage', 'total_storage_limit', 'storage_percentage']
    list_filter = []
    search_fields = ['user__email']
    raw_id_fields = ['user']


@admin.register(UserSubscription)
class UserSubscriptionAdmin(admin.ModelAdmin):
    """User Subscription admin."""
    list_display = ['user', 'plan', 'status', 'amount', 'billing_cycle', 'is_active']
    list_filter = ['plan', 'status', 'billing_cycle', 'is_active']
    search_fields = ['user__email', 'provider']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'
