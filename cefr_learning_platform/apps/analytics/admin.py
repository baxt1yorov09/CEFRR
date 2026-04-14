"""
Admin configuration for admin panel app.
"""
from django.contrib import admin
from .models import (
    AdminAction, SupportTicket, TicketReply, ContentReport, SystemAlert,
    PlatformAnalytics, ContentModerationQueue, AdminNotification,
    UserVerification, SystemConfiguration, ScheduledTask
)


@admin.register(AdminAction)
class AdminActionAdmin(admin.ModelAdmin):
    """Admin Action admin."""
    list_display = ['admin_user', 'action_type', 'target_model', 'target_id', 'created_at']
    list_filter = ['action_type', 'created_at']
    search_fields = ['admin_user__email', 'description']
    raw_id_fields = ['admin_user']
    date_hierarchy = 'created_at'


@admin.register(SupportTicket)
class SupportTicketAdmin(admin.ModelAdmin):
    """Support Ticket admin."""
    list_display = ['ticket_number', 'user', 'subject', 'category', 'status', 'priority', 'created_at']
    list_filter = ['status', 'priority', 'category', 'created_at']
    search_fields = ['ticket_number', 'user__email', 'subject']
    raw_id_fields = ['user', 'assigned_to']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('ticket_number', 'user', 'subject', 'description', 'category')
        }),
        ('Status', {
            'fields': ('status', 'priority', 'assigned_to')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'resolved_at')
        }),
    )


@admin.register(TicketReply)
class TicketReplyAdmin(admin.ModelAdmin):
    """Ticket Reply admin."""
    list_display = ['ticket', 'user', 'is_staff_reply', 'created_at']
    list_filter = ['is_staff_reply', 'created_at']
    search_fields = ['ticket__ticket_number', 'user__email', 'message']
    raw_id_fields = ['ticket', 'user']
    date_hierarchy = 'created_at'


@admin.register(ContentReport)
class ContentReportAdmin(admin.ModelAdmin):
    """Content Report admin."""
    list_display = ['reporter', 'content_type', 'content_id', 'report_type', 'status', 'created_at']
    list_filter = ['report_type', 'status', 'created_at']
    search_fields = ['reporter__email', 'description']
    raw_id_fields = ['reporter', 'reviewed_by']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Report Info', {
            'fields': ('reporter', 'content_type', 'content_id', 'report_type', 'description')
        }),
        ('Review', {
            'fields': ('status', 'reviewed_by', 'admin_notes', 'action_taken')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'reviewed_at')
        }),
    )


@admin.register(SystemAlert)
class SystemAlertAdmin(admin.ModelAdmin):
    """System Alert admin."""
    list_display = ['alert_type', 'title', 'severity', 'is_resolved', 'created_at']
    list_filter = ['alert_type', 'is_resolved', 'severity', 'created_at']
    search_fields = ['title', 'message']
    date_hierarchy = 'created_at'


@admin.register(PlatformAnalytics)
class PlatformAnalyticsAdmin(admin.ModelAdmin):
    """Platform Analytics admin."""
    list_display = ['date', 'total_users', 'active_users', 'new_signups', 'total_revenue']
    list_filter = ['date']
    search_fields = ['date']
    date_hierarchy = 'date'
    
    fieldsets = (
        ('User Metrics', {
            'fields': ('total_users', 'active_users', 'new_signups', 'churned_users')
        }),
        ('Engagement Metrics', {
            'fields': ('daily_active_users', 'monthly_active_users', 'average_session_duration', 'total_sessions')
        }),
        ('Content Metrics', {
            'fields': ('lessons_completed', 'tests_taken', 'movies_watched', 'books_read')
        }),
        ('Revenue Metrics', {
            'fields': ('total_revenue', 'paying_users', 'monthly_recurring_revenue')
        }),
        ('Support Metrics', {
            'fields': ('support_tickets_opened', 'support_tickets_resolved', 'average_response_time')
        }),
        ('System Metrics', {
            'fields': ('server_load', 'storage_used', 'bandwidth_used')
        }),
    )


@admin.register(ContentModerationQueue)
class ContentModerationQueueAdmin(admin.ModelAdmin):
    """Content Moderation Queue admin."""
    list_display = ['content_type', 'content_id', 'submitted_by', 'status', 'priority', 'created_at']
    list_filter = ['content_type', 'status', 'priority', 'created_at']
    search_fields = ['submitted_by__email']
    raw_id_fields = ['submitted_by', 'reviewed_by']
    date_hierarchy = 'created_at'


@admin.register(AdminNotification)
class AdminNotificationAdmin(admin.ModelAdmin):
    """Admin Notification admin."""
    list_display = ['admin_user', 'notification_type', 'title', 'is_read', 'is_action_required', 'created_at']
    list_filter = ['notification_type', 'is_read', 'is_action_required', 'created_at']
    search_fields = ['admin_user__email', 'title', 'message']
    raw_id_fields = ['admin_user']
    date_hierarchy = 'created_at'


@admin.register(UserVerification)
class UserVerificationAdmin(admin.ModelAdmin):
    """User Verification admin."""
    list_display = ['user', 'verification_type', 'status', 'created_at']
    list_filter = ['verification_type', 'status', 'created_at']
    search_fields = ['user__email']
    raw_id_fields = ['user', 'reviewed_by']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Verification Info', {
            'fields': ('user', 'verification_type', 'status', 'verification_data', 'documents')
        }),
        ('Review', {
            'fields': ('reviewed_by', 'review_notes')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'reviewed_at', 'expires_at')
        }),
    )


@admin.register(SystemConfiguration)
class SystemConfigurationAdmin(admin.ModelAdmin):
    """System Configuration admin."""
    list_display = ['config_type', 'key', 'value', 'is_encrypted', 'updated_at']
    list_filter = ['config_type', 'is_encrypted', 'updated_at']
    search_fields = ['key', 'description']
    raw_id_fields = ['created_by', 'updated_by']
    date_hierarchy = 'updated_at'
    
    fieldsets = (
        ('Configuration', {
            'fields': ('config_type', 'key', 'value', 'description')
        }),
        ('Validation', {
            'fields': ('is_encrypted', 'validation_regex')
        }),
        ('Metadata', {
            'fields': ('created_by', 'updated_by')
        }),
    )


@admin.register(ScheduledTask)
class ScheduledTaskAdmin(admin.ModelAdmin):
    """Scheduled Task admin."""
    list_display = ['task_type', 'name', 'status', 'scheduled_at', 'is_recurring', 'created_at']
    list_filter = ['task_type', 'status', 'is_recurring', 'created_at']
    search_fields = ['name', 'description']
    raw_id_fields = ['created_by']
    date_hierarchy = 'scheduled_at'
    
    fieldsets = (
        ('Task Info', {
            'fields': ('task_type', 'name', 'description')
        }),
        ('Scheduling', {
            'fields': ('scheduled_at', 'repeat_interval', 'is_recurring')
        }),
        ('Execution', {
            'fields': ('status', 'started_at', 'completed_at', 'result', 'error_message')
        }),
        ('Metadata', {
            'fields': ('created_by',)
        }),
    )
