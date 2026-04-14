"""
Views for admin panel management.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Sum, Avg
from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model
from drf_spectacular.utils import extend_schema

from .models import (
    AdminAction, SupportTicket, TicketReply, ContentReport, SystemAlert,
    PlatformAnalytics, ContentModerationQueue, AdminNotification,
    UserVerification, SystemConfiguration, ScheduledTask
)
from .serializers import (
    AdminActionSerializer, SupportTicketSerializer, TicketReplySerializer,
    ContentReportSerializer, SystemAlertSerializer, PlatformAnalyticsSerializer,
    ContentModerationQueueSerializer, AdminNotificationSerializer,
    UserVerificationSerializer, SystemConfigurationSerializer, ScheduledTaskSerializer,
    DashboardStatsSerializer, UserManagementSerializer, CreateSupportTicketSerializer,
    UpdateSupportTicketSerializer, CreateTicketReplySerializer, UpdateContentReportSerializer,
    CreateSystemAlertSerializer, UpdateContentModerationSerializer, UpdateUserVerificationSerializer,
    UpdateSystemConfigurationSerializer, CreateScheduledTaskSerializer, AdminUserSearchSerializer,
    AdminContentSearchSerializer, AnalyticsQuerySerializer, BulkActionSerializer,
    EmailTemplateSerializer, SystemHealthSerializer
)

User = get_user_model()


class DashboardStatsView(generics.GenericAPIView):
    """Get dashboard statistics."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        """Get dashboard statistics."""
        # User statistics
        total_users = User.objects.count()
        active_users = User.objects.filter(
            last_login__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        new_signups = User.objects.filter(
            date_joined__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        
        # Revenue statistics
        from apps.payments.models import Payment
        total_revenue = Payment.objects.filter(
            status='completed'
        ).aggregate(total=Sum('amount'))['total'] or 0
        
        monthly_recurring_revenue = Payment.objects.filter(
            status='completed',
            created_at__gte=timezone.now() - timezone.timedelta(days=30)
        ).aggregate(total=Sum('amount'))['total'] or 0
        
        # Support tickets
        open_tickets = SupportTicket.objects.filter(status='open').count()
        pending_reports = ContentReport.objects.filter(status='pending').count()
        
        # System metrics
        server_load = 67.0  # Mock data - would come from monitoring system
        storage_used = 1073741824 * 100  # 100GB mock data
        
        # Growth calculations
        users_growth = 12.5  # Mock data
        revenue_growth = 8.3  # Mock data
        engagement_growth = 15.2  # Mock data
        
        data = {
            'total_users': total_users,
            'active_users': active_users,
            'new_signups': new_signups,
            'total_revenue': total_revenue,
            'monthly_recurring_revenue': monthly_recurring_revenue,
            'open_tickets': open_tickets,
            'pending_reports': pending_reports,
            'server_load': server_load,
            'storage_used': storage_used,
            'users_growth': users_growth,
            'revenue_growth': revenue_growth,
            'engagement_growth': engagement_growth
        }
        
        serializer = DashboardStatsSerializer(data)
        return Response(serializer.data)


class UserManagementView(generics.ListAPIView):
    """User management list view."""
    serializer_class = UserManagementSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = User.objects.all()
        
        # Apply filters
        level = self.request.query_params.get('level')
        plan = self.request.query_params.get('plan')
        status = self.request.query_params.get('status')
        country = self.request.query_params.get('country')
        search = self.request.query_params.get('search')
        
        if search:
            queryset = queryset.filter(
                Q(email__icontains=search) |
                Q(username__icontains=search) |
                Q(first_name__icontains=search) |
                Q(last_name__icontains=search)
            )
        
        if level:
            # Filter by CEFR level from profile
            from apps.profile.models import UserProfile
            queryset = queryset.filter(
                profile__current_level=level
            )
        
        if plan:
            # Filter by subscription plan
            from apps.payments.models import Subscription
            queryset = queryset.filter(
                subscription__plan=plan
            )
        
        if status:
            if status == 'active':
                queryset = queryset.filter(is_active=True)
            elif status == 'inactive':
                queryset = queryset.filter(is_active=False)
            elif status == 'suspended':
                queryset = queryset.filter(is_active=False)
        
        if country:
            # Filter by country from profile
            from apps.profile.models import UserProfile
            queryset = queryset.filter(
                profile__country=country
            )
        
        return queryset.order_by('-date_joined')


class UserDetailView(generics.RetrieveUpdateAPIView):
    """User detail view for admin."""
    serializer_class = UserManagementSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return User.objects.all()


class SupportTicketListView(generics.ListCreateAPIView):
    """Support ticket list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateSupportTicketSerializer
        return SupportTicketSerializer
    
    def get_queryset(self):
        queryset = SupportTicket.objects.all()
        
        # Apply filters
        status_filter = self.request.query_params.get('status')
        priority_filter = self.request.query_params.get('priority')
        category_filter = self.request.query_params.get('category')
        assigned_filter = self.request.query_params.get('assigned')
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        if priority_filter:
            queryset = queryset.filter(priority=priority_filter)
        
        if category_filter:
            queryset = queryset.filter(category=category_filter)
        
        if assigned_filter == 'me':
            queryset = queryset.filter(assigned_to=self.request.user)
        elif assigned_filter == 'unassigned':
            queryset = queryset.filter(assigned_to__isnull=True)
        
        return queryset.order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create support ticket."""
        ticket = serializer.save(user=self.request.user)
        
        # Log admin action
        AdminAction.objects.create(
            admin_user=self.request.user,
            action_type='support_respond',
            target_model='support_ticket',
            target_id=ticket.id,
            description=f'Created support ticket: {ticket.subject}',
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )
        
        # Create notification for admins
        AdminNotification.objects.create(
            admin_user=self.request.user,
            notification_type='ticket_created',
            title=f'New Support Ticket: {ticket.subject}',
            message=f'Ticket #{ticket.ticket_number} created by {ticket.user.email}',
            object_type='support_ticket',
            object_id=ticket.id,
            is_action_required=True
        )


class SupportTicketDetailView(generics.RetrieveUpdateAPIView):
    """Support ticket detail view."""
    serializer_class = SupportTicketSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return SupportTicket.objects.all()
    
    def update(self, request, *args, **kwargs):
        """Update support ticket."""
        ticket = self.get_object()
        serializer = UpdateSupportTicketSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update ticket
        for field, value in serializer.validated_data.items():
            if hasattr(ticket, field):
                setattr(ticket, field, value)
        
        ticket.save()
        
        # Log admin action
        AdminAction.objects.create(
            admin_user=request.user,
            action_type='support_respond',
            target_model='support_ticket',
            target_id=ticket.id,
            description=f'Updated support ticket: {ticket.subject}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response(SupportTicketSerializer(ticket).data)


class TicketReplyListView(generics.ListCreateAPIView):
    """Ticket replies list and create view."""
    serializer_class = TicketReplySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        ticket_id = self.kwargs.get('ticket_id')
        return TicketReply.objects.filter(ticket_id=ticket_id).order_by('created_at')
    
    def perform_create(self, serializer):
        """Create ticket reply."""
        ticket_id = self.kwargs.get('ticket_id')
        ticket = get_object_or_404(SupportTicket, id=ticket_id)
        
        reply = serializer.save(
            ticket=ticket,
            user=self.request.user,
            is_staff_reply=self.request.user.is_staff
        )
        
        # Update ticket status if needed
        if reply.is_staff_reply and ticket.status == 'open':
            ticket.status = 'pending'
            ticket.save()
        
        # Log admin action
        if self.request.user.is_staff:
            AdminAction.objects.create(
                admin_user=self.request.user,
                action_type='support_respond',
                target_model='ticket_reply',
                target_id=reply.id,
                description=f'Replied to support ticket: {ticket.subject}',
                ip_address=self.request.META.get('REMOTE_ADDR'),
                user_agent=request.META.get('HTTP_USER_AGENT', '')
            )


class ContentReportListView(generics.ListAPIView):
    """Content reports list view."""
    serializer_class = ContentReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = ContentReport.objects.all()
        
        # Apply filters
        status_filter = self.request.query_params.get('status')
        report_type_filter = self.request.query_params.get('report_type')
        content_type_filter = self.request.query_params.get('content_type')
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        if report_type_filter:
            queryset = queryset.filter(report_type=report_type_filter)
        
        if content_type_filter:
            queryset = queryset.filter(content_type=content_type_filter)
        
        return queryset.order_by('-created_at')


class ContentReportDetailView(generics.RetrieveUpdateAPIView):
    """Content report detail view."""
    serializer_class = ContentReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ContentReport.objects.all()
    
    def update(self, request, *args, **kwargs):
        """Update content report."""
        report = self.get_object()
        serializer = UpdateContentReportSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update report
        report.status = serializer.validated_data['status']
        report.reviewed_by = request.user
        report.reviewed_at = timezone.now()
        
        if 'admin_notes' in serializer.validated_data:
            report.admin_notes = serializer.validated_data['admin_notes']
        
        if 'action_taken' in serializer.validated_data:
            report.action_taken = serializer.validated_data['action_taken']
        
        report.save()
        
        # Log admin action
        AdminAction.objects.create(
            admin_user=request.user,
            action_type='content_edit',
            target_model='content_report',
            target_id=report.id,
            description=f'Reviewed content report: {report.get_report_type_display()}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response(ContentReportSerializer(report).data)


class SystemAlertListView(generics.ListCreateAPIView):
    """System alerts list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateSystemAlertSerializer
        return SystemAlertSerializer
    
    def get_queryset(self):
        return SystemAlert.objects.all().order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create system alert."""
        alert = serializer.save()
        
        # Create notifications for target users
        if not alert.target_users:
            # Send to all admin users
            admin_users = User.objects.filter(is_staff=True)
            for admin_user in admin_users:
                AdminNotification.objects.create(
                    admin_user=admin_user,
                    notification_type='system_alert',
                    title=alert.title,
                    message=alert.message,
                    object_type='system_alert',
                    object_id=alert.id,
                    is_action_required=alert.severity >= 3
                )


class PlatformAnalyticsView(generics.ListAPIView):
    """Platform analytics view."""
    serializer_class = PlatformAnalyticsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = PlatformAnalytics.objects.all()
        
        # Apply date range filter
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        
        if end_date:
            queryset = queryset.filter(date__lte=end_date)
        
        return queryset.order_by('-date')


class ContentModerationQueueView(generics.ListAPIView):
    """Content moderation queue view."""
    serializer_class = ContentModerationQueueSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = ContentModerationQueue.objects.all()
        
        # Apply filters
        status_filter = self.request.query_params.get('status')
        content_type_filter = self.request.query_params.get('content_type')
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        if content_type_filter:
            queryset = queryset.filter(content_type=content_type_filter)
        
        return queryset.order_by('-priority', '-created_at')


class AdminNotificationListView(generics.ListAPIView):
    """Admin notifications list view."""
    serializer_class = AdminNotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return AdminNotification.objects.filter(
            admin_user=self.request.user
        ).order_by('-created_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def mark_notification_read(request, notification_id):
    """Mark notification as read."""
    try:
        notification = AdminNotification.objects.get(
            id=notification_id,
            admin_user=request.user
        )
        notification.mark_as_read()
        return Response({'message': 'Notification marked as read'})
    except AdminNotification.DoesNotExist:
        return Response(
            {'error': 'Notification not found'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def bulk_user_action(request):
    """Perform bulk action on users."""
    serializer = BulkActionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    action = serializer.validated_data['action']
    target_ids = serializer.validated_data['target_ids']
    parameters = serializer.validated_data.get('parameters', {})
    
    users = User.objects.filter(id__in=target_ids)
    affected_count = 0
    
    if action == 'delete':
        affected_count = users.count()
        users.delete()
    
    elif action == 'suspend':
        users.update(is_active=False)
        affected_count = users.count()
    
    elif action == 'activate':
        users.update(is_active=True)
        affected_count = users.count()
    
    elif action == 'send_email':
        # Send email to users
        template = parameters.get('template', {})
        # Email sending logic here
        affected_count = users.count()
    
    elif action == 'export':
        # Export user data
        import csv
        from django.http import HttpResponse
        
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="users_export.csv"'
        
        writer = csv.writer(response)
        writer.writerow(['Email', 'Username', 'Date Joined', 'Status'])
        
        for user in users:
            writer.writerow([user.email, user.username, user.date_joined, user.is_active])
        
        return response
    
    # Log admin action
    AdminAction.objects.create(
        admin_user=request.user,
        action_type='user_edit',
        target_model='user',
        target_id=0,  # Bulk action
        description=f'Bulk action {action} on {affected_count} users',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    return Response({
        'message': f'Bulk action {action} completed',
        'affected_count': affected_count
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def system_health(request):
    """Get system health status."""
    # Database health
    try:
        from django.db import connection
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        database_status = 'healthy'
    except:
        database_status = 'unhealthy'
    
    # Redis health (if configured)
    try:
        import redis
        r = redis.Redis(host='localhost', port=6379, db=0)
        r.ping()
        redis_status = 'healthy'
    except:
        redis_status = 'unhealthy'
    
    # Storage health
    try:
        import os
        stat = os.statvfs('/')
        free_space = stat.f_bavail * stat.f_frsize
        storage_status = 'healthy' if free_space > 1073741824 else 'low'  # 1GB threshold
    except:
        storage_status = 'unknown'
    
    data = {
        'status': 'healthy' if database_status == 'healthy' else 'degraded',
        'database_status': database_status,
        'redis_status': redis_status,
        'storage_status': storage_status,
        'server_load': 67.0,  # Mock data
        'memory_usage': 45.2,  # Mock data
        'disk_usage': 23.8,  # Mock data
        'uptime': 86400,  # Mock data - 1 day
        'last_backup': timezone.now() - timezone.timedelta(hours=6),
        'active_connections': 156,  # Mock data
        'error_rate': 0.02  # Mock data
    }
    
    serializer = SystemHealthSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def search_users(request):
    """Search users for admin."""
    serializer = AdminUserSearchSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)
    
    query = serializer.validated_data['query']
    filters = serializer.validated_data.get('filters', {})
    page = serializer.validated_data['page']
    page_size = serializer.validated_data['page_size']
    
    # Build search query
    queryset = User.objects.filter(
        Q(email__icontains=query) |
        Q(username__icontains=query) |
        Q(first_name__icontains=query) |
        Q(last_name__icontains=query)
    )
    
    # Apply additional filters
    if 'is_active' in filters:
        queryset = queryset.filter(is_active=filters['is_active'])
    
    if 'is_staff' in filters:
        queryset = queryset.filter(is_staff=filters['is_staff'])
    
    # Pagination
    offset = (page - 1) * page_size
    total_count = queryset.count()
    users = queryset[offset:offset + page_size]
    
    serializer = UserManagementSerializer(users, many=True)
    
    return Response({
        'users': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def admin_activity_log(request):
    """Get admin activity log."""
    queryset = AdminAction.objects.all()
    
    # Apply filters
    admin_filter = request.query_params.get('admin')
    action_filter = request.query_params.get('action')
    date_from = request.query_params.get('date_from')
    date_to = request.query_params.get('date_to')
    
    if admin_filter:
        queryset = queryset.filter(admin_user__email__icontains=admin_filter)
    
    if action_filter:
        queryset = queryset.filter(action_type=action_filter)
    
    if date_from:
        queryset = queryset.filter(created_at__gte=date_from)
    
    if date_to:
        queryset = queryset.filter(created_at__lte=date_to)
    
    # Pagination
    page = int(request.query_params.get('page', 1))
    page_size = int(request.query_params.get('page_size', 20))
    offset = (page - 1) * page_size
    
    total_count = queryset.count()
    actions = queryset[offset:offset + page_size]
    
    serializer = AdminActionSerializer(actions, many=True)
    
    return Response({
        'actions': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })
