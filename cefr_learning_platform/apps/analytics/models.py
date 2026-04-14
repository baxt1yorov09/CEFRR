"""
Models for admin panel management.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class AdminAction(models.Model):
    """Track admin actions for audit trail."""
    ACTION_TYPES = [
        ('user_edit', 'User Edit'),
        ('user_suspend', 'User Suspend'),
        ('user_delete', 'User Delete'),
        ('user_reset_password', 'User Reset Password'),
        ('content_add', 'Content Add'),
        ('content_edit', 'Content Edit'),
        ('content_delete', 'Content Delete'),
        ('content_publish', 'Content Publish'),
        ('payment_refund', 'Payment Refund'),
        ('support_respond', 'Support Response'),
        ('promo_create', 'Promo Code Create'),
        ('subscription_modify', 'Subscription Modify'),
        ('system_config', 'System Configuration'),
    ]
    
    admin_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='admin_actions')
    action_type = models.CharField(max_length=50, choices=ACTION_TYPES)
    target_model = models.CharField(max_length=50)
    target_id = models.IntegerField()
    description = models.TextField()
    metadata = models.JSONField(default=dict, blank=True)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'admin_actions'
        verbose_name = 'Admin Action'
        verbose_name_plural = 'Admin Actions'
        indexes = [
            models.Index(fields=['admin_user', 'created_at'], name='admin_user_created_at_idx'),
            models.Index(['action_type', 'created_at'], name='action_type_created_at_idx'),
            models.Index(['target_model', 'target_id'], name='target_model_target_id_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.admin_user.email} - {self.action_type}"


class SupportTicket(models.Model):
    """Support ticket system."""
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('pending', 'Pending'),
        ('resolved', 'Resolved'),
        ('closed', 'Closed'),
    ]
    
    PRIORITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('urgent', 'Urgent'),
    ]
    
    CATEGORY_CHOICES = [
        ('technical', 'Technical Issue'),
        ('billing', 'Billing/Payment'),
        ('account', 'Account Issue'),
        ('content', 'Content Issue'),
        ('feature', 'Feature Request'),
        ('bug', 'Bug Report'),
        ('other', 'Other'),
    ]
    
    ticket_number = models.CharField(max_length=20, unique=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='support_tickets')
    subject = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='medium')
    
    # Assignment
    assigned_to = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='assigned_tickets'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'support_tickets'
        verbose_name = 'Support Ticket'
        verbose_name_plural = 'Support Tickets'
        indexes = [
            models.Index(['status', 'priority', 'created_at'], name='support_status_priority_idx'),
            models.Index(['user', 'created_at'], name='support_user_created_idx'),
            models.Index(['assigned_to', 'status'], name='support_assigned_status_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"#{self.ticket_number} - {self.subject}"
    
    def save(self, *args, **kwargs):
        if not self.ticket_number:
            self.ticket_number = self.generate_ticket_number()
        super().save(*args, **kwargs)
    
    def generate_ticket_number(self):
        """Generate unique ticket number."""
        import random
        while True:
            number = f"TKT{random.randint(100000, 999999)}"
            if not SupportTicket.objects.filter(ticket_number=number).exists():
                return number
    
    def close(self):
        """Close ticket."""
        self.status = 'closed'
        self.resolved_at = timezone.now()
        self.save()


class TicketReply(models.Model):
    """Support ticket replies."""
    ticket = models.ForeignKey(SupportTicket, on_delete=models.CASCADE, related_name='replies')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField()
    is_staff_reply = models.BooleanField(default=False)
    attachments = models.JSONField(default=list, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'ticket_replies'
        verbose_name = 'Ticket Reply'
        verbose_name_plural = 'Ticket Replies'
        indexes = [
            models.Index(['ticket', 'created_at'], name='ticket_reply_created_idx'),
            models.Index(['user', 'created_at'], name='ticket_reply_user_idx'),
        ]
        ordering = ['created_at']
    
    def __str__(self):
        return f"Reply to {self.ticket.ticket_number}"


class ContentReport(models.Model):
    """Content moderation reports."""
    REPORT_TYPES = [
        ('spam', 'Spam'),
        ('inappropriate', 'Inappropriate Content'),
        ('copyright', 'Copyright Violation'),
        ('harassment', 'Harassment'),
        ('misinformation', 'Misinformation'),
        ('other', 'Other'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('reviewing', 'Under Review'),
        ('resolved', 'Resolved'),
        ('dismissed', 'Dismissed'),
    ]
    
    reporter = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reports_made')
    content_type = models.CharField(max_length=50)  # 'lesson', 'test', 'movie', 'book', 'forum_post'
    content_id = models.IntegerField()
    report_type = models.CharField(max_length=20, choices=REPORT_TYPES)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Review
    reviewed_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='reviewed_reports'
    )
    admin_notes = models.TextField(blank=True)
    action_taken = models.CharField(max_length=100, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'content_reports'
        verbose_name = 'Content Report'
        verbose_name_plural = 'Content Reports'
        indexes = [
            models.Index(['status', 'created_at'], name='analytics_status_created_idx'),
            models.Index(['reporter', 'created_at'], name='analytics_reporter_idx'),
            models.Index(['content_type', 'content_id'], name='analytics_report_content_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Report on {self.content_type} #{self.content_id}"


class SystemAlert(models.Model):
    """System alerts and notifications."""
    ALERT_TYPES = [
        ('error', 'Error'),
        ('warning', 'Warning'),
        ('info', 'Info'),
        ('success', 'Success'),
    ]
    
    alert_type = models.CharField(max_length=20, choices=ALERT_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    is_resolved = models.BooleanField(default=False)
    severity = models.IntegerField(
        default=1,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    
    # Targeting
    target_users = models.JSONField(default=list)  # List of user IDs, empty = all admins
    expires_at = models.DateTimeField(null=True, blank=True)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'system_alerts'
        verbose_name = 'System Alert'
        verbose_name_plural = 'System Alerts'
        indexes = [
            models.Index(['is_resolved', 'created_at'], name='is_resolved_created_at_idx'),
            models.Index(['alert_type', 'severity'], name='alert_type_severity_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.alert_type.title()}: {self.title}"
    
    def is_active(self):
        """Check if alert is still active."""
        if self.is_resolved:
            return False
        if self.expires_at and self.expires_at < timezone.now():
            return False
        return True
    
    def resolve(self):
        """Resolve alert."""
        self.is_resolved = True
        self.resolved_at = timezone.now()
        self.save()


class PlatformAnalytics(models.Model):
    """Platform analytics data."""
    date = models.DateField()
    
    # User Metrics
    total_users = models.IntegerField(default=0)
    active_users = models.IntegerField(default=0)
    new_signups = models.IntegerField(default=0)
    churned_users = models.IntegerField(default=0)
    
    # Engagement Metrics
    daily_active_users = models.IntegerField(default=0)
    monthly_active_users = models.IntegerField(default=0)
    average_session_duration = models.FloatField(default=0.0)
    total_sessions = models.IntegerField(default=0)
    
    # Content Metrics
    lessons_completed = models.IntegerField(default=0)
    tests_taken = models.IntegerField(default=0)
    movies_watched = models.IntegerField(default=0)
    books_read = models.IntegerField(default=0)
    
    # Revenue Metrics
    total_revenue = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    paying_users = models.IntegerField(default=0)
    monthly_recurring_revenue = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Support Metrics
    support_tickets_opened = models.IntegerField(default=0)
    support_tickets_resolved = models.IntegerField(default=0)
    average_response_time = models.FloatField(default=0.0)
    
    # System Metrics
    server_load = models.FloatField(default=0.0)
    storage_used = models.BigIntegerField(default=0)
    bandwidth_used = models.BigIntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'analytics_platform_analytics'
        verbose_name = 'Platform Analytics'
        verbose_name_plural = 'Platform Analytics'
        indexes = [
            models.Index(fields=['date'], name='date_idx'),
            models.Index(['created_at'], name='created_at_idx'),
        ]
        ordering = ['-date']
    
    def __str__(self):
        return f"Analytics for {self.date}"


class ContentModerationQueue(models.Model):
    """Content moderation queue."""
    CONTENT_TYPES = [
        ('lesson', 'Lesson'),
        ('test', 'Test'),
        ('movie', 'Movie'),
        ('book', 'Book'),
        ('article', 'Article'),
        ('forum_post', 'Forum Post'),
        ('user_comment', 'User Comment'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('needs_changes', 'Needs Changes'),
    ]
    
    content_type = models.CharField(max_length=20, choices=CONTENT_TYPES)
    content_id = models.IntegerField()
    submitted_by = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='submitted_content'
    )
    
    # Moderation
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    reviewed_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='reviewed_content'
    )
    review_notes = models.TextField(blank=True)
    
    # Priority
    priority = models.IntegerField(
        default=1,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'content_moderation_queue'
        verbose_name = 'Content Moderation Queue'
        verbose_name_plural = 'Content Moderation Queue'
        indexes = [
            models.Index(['status', 'priority', 'created_at'], name='analytics_status_priority_idx'),
            models.Index(['content_type', 'content_id'], name='analytics_content_type_idx'),
            models.Index(['submitted_by', 'created_at'], name='analytics_submitted_by_idx'),
        ]
        ordering = ['-priority', '-created_at']
    
    def __str__(self):
        return f"{self.content_type} #{self.content_id} - {self.status}"


class AdminNotification(models.Model):
    """Admin notifications."""
    NOTIFICATION_TYPES = [
        ('ticket_created', 'New Support Ticket'),
        ('content_reported', 'Content Reported'),
        ('user_reported', 'User Reported'),
        ('payment_issue', 'Payment Issue'),
        ('system_alert', 'System Alert'),
        ('content_pending', 'Content Pending Review'),
        ('user_verification', 'User Verification Required'),
    ]
    
    admin_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='admin_notifications')
    notification_type = models.CharField(max_length=50, choices=NOTIFICATION_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    
    # Related object
    object_type = models.CharField(max_length=50, blank=True)
    object_id = models.IntegerField(null=True, blank=True)
    
    # Status
    is_read = models.BooleanField(default=False)
    is_action_required = models.BooleanField(default=False)
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'admin_notifications'
        verbose_name = 'Admin Notification'
        verbose_name_plural = 'Admin Notifications'
        indexes = [
            models.Index(['admin_user', 'is_read', 'created_at'], name='admin_notify_user_read_idx'),
            models.Index(['notification_type', 'created_at'], name='admin_notify_type_idx'),
            models.Index(['is_action_required', 'created_at'], name='admin_notify_action_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.admin_user.email} - {self.title}"
    
    def mark_as_read(self):
        """Mark notification as read."""
        if not self.is_read:
            self.is_read = True
            self.read_at = timezone.now()
            self.save(update_fields=['is_read', 'read_at'])


class UserVerification(models.Model):
    """User verification requests."""
    VERIFICATION_TYPES = [
        ('email', 'Email Verification'),
        ('phone', 'Phone Verification'),
        ('identity', 'Identity Verification'),
        ('teacher', 'Teacher Verification'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('expired', 'Expired'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='verification_requests')
    verification_type = models.CharField(max_length=20, choices=VERIFICATION_TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Verification data
    verification_data = models.JSONField(default=dict)
    documents = models.JSONField(default=list)  # List of uploaded document URLs
    
    # Review
    reviewed_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='reviewed_verifications'
    )
    review_notes = models.TextField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_verifications'
        verbose_name = 'User Verification'
        verbose_name_plural = 'User Verifications'
        indexes = [
            models.Index(['user', 'verification_type'], name='analytics_user_verify_type_idx'),
            models.Index(['status', 'created_at'], name='analytics_verify_status_idx'),
            models.Index(['reviewed_by', 'status'], name='analytics_reviewer_status_idx'),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.verification_type}"
    
    def approve(self, admin_user, notes=""):
        """Approve verification."""
        self.status = 'approved'
        self.reviewed_by = admin_user
        self.review_notes = notes
        self.reviewed_at = timezone.now()
        self.save()
    
    def reject(self, admin_user, notes=""):
        """Reject verification."""
        self.status = 'rejected'
        self.reviewed_by = admin_user
        self.review_notes = notes
        self.reviewed_at = timezone.now()
        self.save()


class SystemConfiguration(models.Model):
    """System configuration settings."""
    CONFIG_TYPES = [
        ('general', 'General Settings'),
        ('email', 'Email Settings'),
        ('payment', 'Payment Settings'),
        ('security', 'Security Settings'),
        ('feature_flags', 'Feature Flags'),
        ('maintenance', 'Maintenance Mode'),
    ]
    
    config_type = models.CharField(max_length=20, choices=CONFIG_TYPES)
    key = models.CharField(max_length=100)
    value = models.TextField()
    description = models.TextField(blank=True)
    
    # Validation
    is_encrypted = models.BooleanField(default=False)
    validation_regex = models.CharField(max_length=200, blank=True)
    
    # Metadata
    created_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='created_configs'
    )
    updated_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='updated_configs'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'system_configurations'
        verbose_name = 'System Configuration'
        verbose_name_plural = 'System Configurations'
        unique_together = ['config_type', 'key']
        indexes = [
            models.Index(['config_type', 'key'], name='config_type_key_idx'),
            models.Index(['updated_at'], name='updated_at_idx'),
        ]
        ordering = ['config_type', 'key']
    
    def __str__(self):
        return f"{self.config_type}.{self.key}"


class ScheduledTask(models.Model):
    """Scheduled tasks for automation."""
    TASK_TYPES = [
        ('backup', 'Database Backup'),
        ('analytics', 'Generate Analytics'),
        ('cleanup', 'Data Cleanup'),
        ('email', 'Send Emails'),
        ('report', 'Generate Reports'),
        ('maintenance', 'System Maintenance'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('running', 'Running'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]
    
    task_type = models.CharField(max_length=20, choices=TASK_TYPES)
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    
    # Scheduling
    scheduled_at = models.DateTimeField()
    repeat_interval = models.CharField(max_length=50, blank=True)  # Cron expression
    is_recurring = models.BooleanField(default=False)
    
    # Execution
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    # Results
    result = models.JSONField(default=dict, blank=True)
    error_message = models.TextField(blank=True)
    
    # Metadata
    created_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='created_tasks'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'scheduled_tasks'
        verbose_name = 'Scheduled Task'
        verbose_name_plural = 'Scheduled Tasks'
        indexes = [
            models.Index(['status', 'scheduled_at'], name='status_scheduled_at_idx'),
            models.Index(['task_type', 'status'], name='task_type_status_idx'),
            models.Index(['is_recurring', 'scheduled_at'], name='is_recurring_scheduled_at_idx'),
        ]
        ordering = ['-scheduled_at']
    
    def __str__(self):
        return f"{self.task_type}: {self.name}"
    
    def start(self):
        """Start task execution."""
        self.status = 'running'
        self.started_at = timezone.now()
        self.save(update_fields=['status', 'started_at'])
    
    def complete(self, result_data=None):
        """Complete task successfully."""
        self.status = 'completed'
        self.completed_at = timezone.now()
        if result_data:
            self.result = result_data
        self.save(update_fields=['status', 'completed_at', 'result'])
    
    def fail(self, error_message):
        """Mark task as failed."""
        self.status = 'failed'
        self.completed_at = timezone.now()
        self.error_message = error_message
        self.save(update_fields=['status', 'completed_at', 'error_message'])
