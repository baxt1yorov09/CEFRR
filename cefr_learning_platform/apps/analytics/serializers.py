"""
Serializers for admin panel management.
"""
from rest_framework import serializers
from django.utils import timezone
from django.contrib.auth import get_user_model
from .models import (
    AdminAction, SupportTicket, TicketReply, ContentReport, SystemAlert,
    PlatformAnalytics, ContentModerationQueue, AdminNotification,
    UserVerification, SystemConfiguration, ScheduledTask
)

User = get_user_model()


class AdminActionSerializer(serializers.ModelSerializer):
    """Serializer for admin actions."""
    admin_user_email = serializers.CharField(source='admin_user.email', read_only=True)
    action_type_display = serializers.CharField(source='get_action_type_display', read_only=True)
    
    class Meta:
        model = AdminAction
        fields = [
            'id', 'admin_user', 'admin_user_email', 'action_type', 'action_type_display',
            'target_model', 'target_id', 'description', 'metadata', 'ip_address',
            'user_agent', 'created_at'
        ]
        read_only_fields = ['admin_user', 'ip_address', 'user_agent']


class SupportTicketSerializer(serializers.ModelSerializer):
    """Serializer for support tickets."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    priority_display = serializers.CharField(source='get_priority_display', read_only=True)
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    assigned_to_email = serializers.CharField(source='assigned_to.email', read_only=True)
    replies_count = serializers.SerializerMethodField()
    
    class Meta:
        model = SupportTicket
        fields = [
            'id', 'ticket_number', 'user', 'user_email', 'user_full_name',
            'subject', 'description', 'category', 'category_display',
            'status', 'status_display', 'priority', 'priority_display',
            'assigned_to', 'assigned_to_email', 'replies_count',
            'created_at', 'updated_at', 'resolved_at'
        ]
        read_only_fields = ['ticket_number', 'user']
    
    def get_replies_count(self, obj):
        """Get number of replies."""
        return obj.replies.count()


class TicketReplySerializer(serializers.ModelSerializer):
    """Serializer for ticket replies."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_full_name = serializers.CharField(source='user.get_full_name', read_only=True)
    
    class Meta:
        model = TicketReply
        fields = [
            'id', 'ticket', 'user', 'user_email', 'user_full_name',
            'message', 'is_staff_reply', 'attachments', 'created_at'
        ]
        read_only_fields = ['user']


class ContentReportSerializer(serializers.ModelSerializer):
    """Serializer for content reports."""
    reporter_email = serializers.CharField(source='reporter.email', read_only=True)
    report_type_display = serializers.CharField(source='get_report_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    reviewed_by_email = serializers.CharField(source='reviewed_by.email', read_only=True)
    
    class Meta:
        model = ContentReport
        fields = [
            'id', 'reporter', 'reporter_email', 'content_type', 'content_id',
            'report_type', 'report_type_display', 'description', 'status',
            'status_display', 'reviewed_by', 'reviewed_by_email', 'admin_notes',
            'action_taken', 'created_at', 'reviewed_at'
        ]
        read_only_fields = ['reporter', 'reviewed_by', 'reviewed_at']


class SystemAlertSerializer(serializers.ModelSerializer):
    """Serializer for system alerts."""
    alert_type_display = serializers.CharField(source='get_alert_type_display', read_only=True)
    is_active = serializers.ReadOnlyField()
    
    class Meta:
        model = SystemAlert
        fields = [
            'id', 'alert_type', 'alert_type_display', 'title', 'message',
            'is_resolved', 'severity', 'target_users', 'expires_at',
            'is_active', 'metadata', 'created_at', 'resolved_at'
        ]


class PlatformAnalyticsSerializer(serializers.ModelSerializer):
    """Serializer for platform analytics."""
    class Meta:
        model = PlatformAnalytics
        fields = [
            'id', 'date', 'total_users', 'active_users', 'new_signups',
            'churned_users', 'daily_active_users', 'monthly_active_users',
            'average_session_duration', 'total_sessions', 'lessons_completed',
            'tests_taken', 'movies_watched', 'books_read', 'total_revenue',
            'paying_users', 'monthly_recurring_revenue', 'support_tickets_opened',
            'support_tickets_resolved', 'average_response_time', 'server_load',
            'storage_used', 'bandwidth_used', 'created_at', 'updated_at'
        ]


class ContentModerationQueueSerializer(serializers.ModelSerializer):
    """Serializer for content moderation queue."""
    submitted_by_email = serializers.CharField(source='submitted_by.email', read_only=True)
    content_type_display = serializers.CharField(source='get_content_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    reviewed_by_email = serializers.CharField(source='reviewed_by.email', read_only=True)
    
    class Meta:
        model = ContentModerationQueue
        fields = [
            'id', 'content_type', 'content_type_display', 'content_id',
            'submitted_by', 'submitted_by_email', 'status', 'status_display',
            'reviewed_by', 'reviewed_by_email', 'review_notes', 'priority',
            'created_at', 'reviewed_at'
        ]
        read_only_fields = ['submitted_by', 'reviewed_by', 'reviewed_at']


class AdminNotificationSerializer(serializers.ModelSerializer):
    """Serializer for admin notifications."""
    notification_type_display = serializers.CharField(source='get_notification_type_display', read_only=True)
    
    class Meta:
        model = AdminNotification
        fields = [
            'id', 'admin_user', 'notification_type', 'notification_type_display',
            'title', 'message', 'object_type', 'object_id', 'is_read',
            'is_action_required', 'metadata', 'created_at', 'read_at'
        ]
        read_only_fields = ['admin_user']


class UserVerificationSerializer(serializers.ModelSerializer):
    """Serializer for user verifications."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    verification_type_display = serializers.CharField(source='get_verification_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    reviewed_by_email = serializers.CharField(source='reviewed_by.email', read_only=True)
    
    class Meta:
        model = UserVerification
        fields = [
            'id', 'user', 'user_email', 'verification_type', 'verification_type_display',
            'status', 'status_display', 'verification_data', 'documents',
            'reviewed_by', 'reviewed_by_email', 'review_notes',
            'created_at', 'reviewed_at', 'expires_at'
        ]
        read_only_fields = ['user', 'reviewed_by', 'reviewed_at']


class SystemConfigurationSerializer(serializers.ModelSerializer):
    """Serializer for system configurations."""
    created_by_email = serializers.CharField(source='created_by.email', read_only=True)
    updated_by_email = serializers.CharField(source='updated_by.email', read_only=True)
    
    class Meta:
        model = SystemConfiguration
        fields = [
            'id', 'config_type', 'key', 'value', 'description',
            'is_encrypted', 'validation_regex', 'created_by', 'created_by_email',
            'updated_by', 'updated_by_email', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_by', 'updated_by']


class ScheduledTaskSerializer(serializers.ModelSerializer):
    """Serializer for scheduled tasks."""
    task_type_display = serializers.CharField(source='get_task_type_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    created_by_email = serializers.CharField(source='created_by.email', read_only=True)
    
    class Meta:
        model = ScheduledTask
        fields = [
            'id', 'task_type', 'task_type_display', 'name', 'description',
            'scheduled_at', 'repeat_interval', 'is_recurring', 'status',
            'status_display', 'started_at', 'completed_at', 'result',
            'error_message', 'created_by', 'created_by_email',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_by', 'started_at', 'completed_at']


class DashboardStatsSerializer(serializers.Serializer):
    """Serializer for dashboard statistics."""
    total_users = serializers.IntegerField()
    active_users = serializers.IntegerField()
    new_signups = serializers.IntegerField()
    total_revenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    monthly_recurring_revenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    open_tickets = serializers.IntegerField()
    pending_reports = serializers.IntegerField()
    server_load = serializers.FloatField()
    storage_used = serializers.IntegerField()
    
    # Growth percentages
    users_growth = serializers.FloatField()
    revenue_growth = serializers.FloatField()
    engagement_growth = serializers.FloatField()


class UserManagementSerializer(serializers.ModelSerializer):
    """Serializer for user management in admin panel."""
    subscription_plan = serializers.CharField(source='subscription.plan', read_only=True)
    subscription_status = serializers.CharField(source='subscription.status', read_only=True)
    is_verified = serializers.SerializerMethodField()
    last_login = serializers.DateTimeField(read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 'email', 'username', 'first_name', 'last_name',
            'date_joined', 'last_login', 'is_active', 'is_staff',
            'subscription_plan', 'subscription_status', 'is_verified'
        ]
    
    def get_is_verified(self, obj):
        """Check if user is verified."""
        return UserVerification.objects.filter(
            user=obj, status='approved'
        ).exists()


class CreateSupportTicketSerializer(serializers.Serializer):
    """Serializer for creating support tickets."""
    subject = serializers.CharField(max_length=200)
    description = serializers.CharField()
    category = serializers.ChoiceField(choices=SupportTicket.CATEGORY_CHOICES)
    priority = serializers.ChoiceField(choices=SupportTicket.PRIORITY_CHOICES)
    attachments = serializers.ListField(child=serializers.URLField(), required=False)


class UpdateSupportTicketSerializer(serializers.Serializer):
    """Serializer for updating support tickets."""
    status = serializers.ChoiceField(choices=SupportTicket.STATUS_CHOICES, required=False)
    priority = serializers.ChoiceField(choices=SupportTicket.PRIORITY_CHOICES, required=False)
    assigned_to = serializers.IntegerField(required=False)
    admin_notes = serializers.CharField(required=False, allow_blank=True)


class CreateTicketReplySerializer(serializers.Serializer):
    """Serializer for creating ticket replies."""
    message = serializers.CharField()
    attachments = serializers.ListField(child=serializers.URLField(), required=False)


class UpdateContentReportSerializer(serializers.Serializer):
    """Serializer for updating content reports."""
    status = serializers.ChoiceField(choices=ContentReport.STATUS_CHOICES)
    admin_notes = serializers.CharField(required=False, allow_blank=True)
    action_taken = serializers.CharField(required=False, allow_blank=True)


class CreateSystemAlertSerializer(serializers.Serializer):
    """Serializer for creating system alerts."""
    alert_type = serializers.ChoiceField(choices=SystemAlert.ALERT_TYPES)
    title = serializers.CharField(max_length=200)
    message = serializers.CharField()
    severity = serializers.IntegerField(min_value=1, max_value=5)
    target_users = serializers.ListField(child=serializers.IntegerField(), required=False)
    expires_at = serializers.DateTimeField(required=False)
    metadata = serializers.DictField(required=False)


class UpdateContentModerationSerializer(serializers.Serializer):
    """Serializer for updating content moderation."""
    status = serializers.ChoiceField(choices=ContentModerationQueue.STATUS_CHOICES)
    review_notes = serializers.CharField(required=False, allow_blank=True)
    priority = serializers.IntegerField(min_value=1, max_value=5, required=False)


class UpdateUserVerificationSerializer(serializers.Serializer):
    """Serializer for updating user verification."""
    status = serializers.ChoiceField(choices=UserVerification.STATUS_CHOICES)
    review_notes = serializers.CharField(required=False, allow_blank=True)


class UpdateSystemConfigurationSerializer(serializers.Serializer):
    """Serializer for updating system configuration."""
    value = serializers.CharField()
    description = serializers.CharField(required=False, allow_blank=True)
    validation_regex = serializers.CharField(required=False, allow_blank=True)


class CreateScheduledTaskSerializer(serializers.Serializer):
    """Serializer for creating scheduled tasks."""
    task_type = serializers.ChoiceField(choices=ScheduledTask.TASK_TYPES)
    name = serializers.CharField(max_length=200)
    description = serializers.CharField(required=False, allow_blank=True)
    scheduled_at = serializers.DateTimeField()
    repeat_interval = serializers.CharField(required=False, allow_blank=True)
    is_recurring = serializers.BooleanField(default=False)


class AdminUserSearchSerializer(serializers.Serializer):
    """Serializer for admin user search."""
    query = serializers.CharField(max_length=200)
    filters = serializers.DictField(required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=100, default=20)


class AdminContentSearchSerializer(serializers.Serializer):
    """Serializer for admin content search."""
    content_type = serializers.CharField(max_length=50)
    query = serializers.CharField(max_length=200, required=False)
    filters = serializers.DictField(required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=100, default=20)


class AnalyticsQuerySerializer(serializers.Serializer):
    """Serializer for analytics queries."""
    start_date = serializers.DateField()
    end_date = serializers.DateField()
    metrics = serializers.ListField(child=serializers.CharField())
    group_by = serializers.CharField(required=False, allow_blank=True)
    filters = serializers.DictField(required=False)


class BulkActionSerializer(serializers.Serializer):
    """Serializer for bulk actions."""
    action = serializers.ChoiceField(choices=[
        ('delete', 'Delete'),
        ('suspend', 'Suspend'),
        ('activate', 'Activate'),
        ('send_email', 'Send Email'),
        ('export', 'Export'),
    ])
    target_ids = serializers.ListField(child=serializers.IntegerField())
    parameters = serializers.DictField(required=False)


class EmailTemplateSerializer(serializers.Serializer):
    """Serializer for email templates."""
    template_name = serializers.CharField(max_length=100)
    subject = serializers.CharField(max_length=200)
    message = serializers.CharField()
    variables = serializers.DictField(required=False)


class SystemHealthSerializer(serializers.Serializer):
    """Serializer for system health check."""
    status = serializers.CharField()
    database_status = serializers.CharField()
    redis_status = serializers.CharField()
    storage_status = serializers.CharField()
    server_load = serializers.FloatField()
    memory_usage = serializers.FloatField()
    disk_usage = serializers.FloatField()
    uptime = serializers.IntegerField()
    last_backup = serializers.DateTimeField()
    active_connections = serializers.IntegerField()
    error_rate = serializers.FloatField()
