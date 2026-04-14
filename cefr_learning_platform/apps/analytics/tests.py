"""
Tests for admin panel management.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    AdminAction, SupportTicket, TicketReply, ContentReport, SystemAlert,
    PlatformAnalytics, ContentModerationQueue, AdminNotification,
    UserVerification, SystemConfiguration, ScheduledTask
)

User = get_user_model()


class AdminActionModelTest(TestCase):
    """Test AdminAction model."""
    
    def setUp(self):
        self.admin_user = User.objects.create_user(
            email='admin@example.com',
            username='admin',
            password='testpass123',
            is_staff=True
        )
        self.action = AdminAction.objects.create(
            admin_user=self.admin_user,
            action_type='user_edit',
            target_model='user',
            target_id=1,
            description='Test action'
        )
    
    def test_admin_action_creation(self):
        """Test admin action creation."""
        self.assertEqual(self.action.admin_user, self.admin_user)
        self.assertEqual(self.action.action_type, 'user_edit')
        self.assertEqual(self.action.target_model, 'user')
        self.assertEqual(self.action.target_id, 1)
    
    def test_admin_action_str(self):
        """Test admin action string representation."""
        self.assertEqual(str(self.action), f"{self.admin_user.email} - user_edit")


class SupportTicketModelTest(TestCase):
    """Test SupportTicket model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.ticket = SupportTicket.objects.create(
            user=self.user,
            subject='Test Issue',
            description='Test description',
            category='technical'
        )
    
    def test_support_ticket_creation(self):
        """Test support ticket creation."""
        self.assertEqual(self.ticket.user, self.user)
        self.assertEqual(self.ticket.subject, 'Test Issue')
        self.assertEqual(self.ticket.category, 'technical')
        self.assertEqual(self.ticket.status, 'open')
    
    def test_ticket_number_generation(self):
        """Test ticket number generation."""
        self.assertTrue(self.ticket.ticket_number.startswith('TKT'))
        self.assertEqual(len(self.ticket.ticket_number), 10)
    
    def test_close_ticket(self):
        """Test closing ticket."""
        self.ticket.close()
        self.assertEqual(self.ticket.status, 'closed')
        self.assertIsNotNone(self.ticket.resolved_at)


class TicketReplyModelTest(TestCase):
    """Test TicketReply model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.ticket = SupportTicket.objects.create(
            user=self.user,
            subject='Test Issue',
            description='Test description'
        )
        self.reply = TicketReply.objects.create(
            ticket=self.ticket,
            user=self.user,
            message='Test reply'
        )
    
    def test_ticket_reply_creation(self):
        """Test ticket reply creation."""
        self.assertEqual(self.reply.ticket, self.ticket)
        self.assertEqual(self.reply.user, self.user)
        self.assertEqual(self.reply.message, 'Test reply')
        self.assertFalse(self.reply.is_staff_reply)


class ContentReportModelTest(TestCase):
    """Test ContentReport model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.report = ContentReport.objects.create(
            reporter=self.user,
            content_type='lesson',
            content_id=1,
            report_type='spam',
            description='Spam content'
        )
    
    def test_content_report_creation(self):
        """Test content report creation."""
        self.assertEqual(self.report.reporter, self.user)
        self.assertEqual(self.report.content_type, 'lesson')
        self.assertEqual(self.report.content_id, 1)
        self.assertEqual(self.report.report_type, 'spam')
        self.assertEqual(self.report.status, 'pending')


class SystemAlertModelTest(TestCase):
    """Test SystemAlert model."""
    
    def setUp(self):
        self.alert = SystemAlert.objects.create(
            alert_type='warning',
            title='Test Alert',
            message='Test message',
            severity=3
        )
    
    def test_system_alert_creation(self):
        """Test system alert creation."""
        self.assertEqual(self.alert.alert_type, 'warning')
        self.assertEqual(self.alert.title, 'Test Alert')
        self.assertEqual(self.alert.message, 'Test message')
        self.assertEqual(self.alert.severity, 3)
        self.assertFalse(self.alert.is_resolved)
    
    def test_is_active(self):
        """Test alert active status."""
        self.assertTrue(self.alert.is_active())
        
        # Test resolved alert
        self.alert.is_resolved = True
        self.alert.save()
        self.assertFalse(self.alert.is_active())
    
    def test_resolve_alert(self):
        """Test resolving alert."""
        self.alert.resolve()
        self.assertTrue(self.alert.is_resolved)
        self.assertIsNotNone(self.alert.resolved_at)


class PlatformAnalyticsModelTest(TestCase):
    """Test PlatformAnalytics model."""
    
    def setUp(self):
        self.analytics = PlatformAnalytics.objects.create(
            date=timezone.now().date(),
            total_users=1000,
            active_users=800,
            new_signups=50,
            total_revenue=1000.00
        )
    
    def test_platform_analytics_creation(self):
        """Test platform analytics creation."""
        self.assertEqual(self.analytics.total_users, 1000)
        self.assertEqual(self.analytics.active_users, 800)
        self.assertEqual(self.analytics.new_signups, 50)
        self.assertEqual(float(self.analytics.total_revenue), 1000.00)


class AdminPanelAPITest(APITestCase):
    """Test admin panel API endpoints."""
    
    def setUp(self):
        self.admin_user = User.objects.create_user(
            email='admin@example.com',
            username='admin',
            password='testpass123',
            is_staff=True
        )
        self.regular_user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.admin_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_dashboard_stats(self):
        """Test getting dashboard statistics."""
        url = '/api/v1/admin_panel/dashboard/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_users', response.data)
        self.assertIn('active_users', response.data)
        self.assertIn('total_revenue', response.data)
    
    def test_get_user_list(self):
        """Test getting user list."""
        url = '/api/v1/admin_panel/users/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
    
    def test_search_users(self):
        """Test searching users."""
        url = '/api/v1/admin_panel/users/search/'
        data = {
            'query': 'admin',
            'page': 1,
            'page_size': 20
        }
        response = self.client.get(url, data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('users', response.data)
        self.assertIn('total_count', response.data)
    
    def test_create_support_ticket(self):
        """Test creating support ticket."""
        url = '/api/v1/admin_panel/tickets/'
        data = {
            'subject': 'Test Issue',
            'description': 'Test description',
            'category': 'technical',
            'priority': 'medium'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('ticket_number', response.data)
        self.assertEqual(response.data['subject'], 'Test Issue')
    
    def test_get_support_tickets(self):
        """Test getting support tickets."""
        # Create a ticket first
        SupportTicket.objects.create(
            user=self.regular_user,
            subject='Test Issue',
            description='Test description'
        )
        
        url = '/api/v1/admin_panel/tickets/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_update_support_ticket(self):
        """Test updating support ticket."""
        # Create a ticket first
        ticket = SupportTicket.objects.create(
            user=self.regular_user,
            subject='Test Issue',
            description='Test description'
        )
        
        url = f'/api/v1/admin_panel/tickets/{ticket.id}/'
        data = {
            'status': 'pending',
            'priority': 'high'
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'pending')
        self.assertEqual(response.data['priority'], 'high')
    
    def test_create_ticket_reply(self):
        """Test creating ticket reply."""
        # Create a ticket first
        ticket = SupportTicket.objects.create(
            user=self.regular_user,
            subject='Test Issue',
            description='Test description'
        )
        
        url = f'/api/v1/admin_panel/tickets/{ticket.id}/replies/'
        data = {
            'message': 'Test reply'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['message'], 'Test reply')
        self.assertTrue(response.data['is_staff_reply'])
    
    def test_get_content_reports(self):
        """Test getting content reports."""
        # Create a report first
        ContentReport.objects.create(
            reporter=self.regular_user,
            content_type='lesson',
            content_id=1,
            report_type='spam',
            description='Spam content'
        )
        
        url = '/api/v1/admin_panel/reports/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_update_content_report(self):
        """Test updating content report."""
        # Create a report first
        report = ContentReport.objects.create(
            reporter=self.regular_user,
            content_type='lesson',
            content_id=1,
            report_type='spam',
            description='Spam content'
        )
        
        url = f'/api/v1/admin_panel/reports/{report.id}/'
        data = {
            'status': 'resolved',
            'admin_notes': 'Handled appropriately'
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'resolved')
        self.assertEqual(response.data['admin_notes'], 'Handled appropriately')
    
    def test_create_system_alert(self):
        """Test creating system alert."""
        url = '/api/v1/admin_panel/alerts/'
        data = {
            'alert_type': 'warning',
            'title': 'Test Alert',
            'message': 'Test message',
            'severity': 3
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['title'], 'Test Alert')
        self.assertEqual(response.data['alert_type'], 'warning')
    
    def test_get_system_alerts(self):
        """Test getting system alerts."""
        # Create an alert first
        SystemAlert.objects.create(
            alert_type='warning',
            title='Test Alert',
            message='Test message',
            severity=3
        )
        
        url = '/api/v1/admin_panel/alerts/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_get_platform_analytics(self):
        """Test getting platform analytics."""
        # Create analytics data first
        PlatformAnalytics.objects.create(
            date=timezone.now().date(),
            total_users=1000,
            active_users=800,
            new_signups=50
        )
        
        url = '/api/v1/admin_panel/analytics/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_get_content_moderation_queue(self):
        """Test getting content moderation queue."""
        # Create a moderation item first
        ContentModerationQueue.objects.create(
            content_type='lesson',
            content_id=1,
            submitted_by=self.regular_user,
            status='pending'
        )
        
        url = '/api/v1/admin_panel/moderation/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_get_admin_notifications(self):
        """Test getting admin notifications."""
        # Create a notification first
        AdminNotification.objects.create(
            admin_user=self.admin_user,
            notification_type='ticket_created',
            title='Test Notification',
            message='Test message'
        )
        
        url = '/api/v1/admin_panel/notifications/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_mark_notification_read(self):
        """Test marking notification as read."""
        # Create a notification first
        notification = AdminNotification.objects.create(
            admin_user=self.admin_user,
            notification_type='ticket_created',
            title='Test Notification',
            message='Test message'
        )
        
        url = f'/api/v1/admin_panel/notifications/{notification.id}/read/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify notification is marked as read
        notification.refresh_from_db()
        self.assertTrue(notification.is_read)
    
    def test_bulk_user_action(self):
        """Test bulk user action."""
        # Create some users
        user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        
        url = '/api/v1/admin_panel/users/bulk-action/'
        data = {
            'action': 'suspend',
            'target_ids': [user1.id, user2.id]
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertIn('affected_count', response.data)
        
        # Verify users are suspended
        user1.refresh_from_db()
        user2.refresh_from_db()
        self.assertFalse(user1.is_active)
        self.assertFalse(user2.is_active)
    
    def test_system_health(self):
        """Test system health check."""
        url = '/api/v1/admin_panel/system/health/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('status', response.data)
        self.assertIn('database_status', response.data)
        self.assertIn('server_load', response.data)
    
    def test_admin_activity_log(self):
        """Test admin activity log."""
        # Create an admin action first
        AdminAction.objects.create(
            admin_user=self.admin_user,
            action_type='user_edit',
            target_model='user',
            target_id=1,
            description='Test action'
        )
        
        url = '/api/v1/admin_panel/system/activity/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('actions', response.data)
        self.assertIn('total_count', response.data)


class AdminPanelPermissionTest(APITestCase):
    """Test admin panel permissions."""
    
    def setUp(self):
        self.regular_user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.regular_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_regular_user_cannot_access_admin_panel(self):
        """Test that regular users cannot access admin panel."""
        url = '/api/v1/admin_panel/dashboard/'
        response = self.client.get(url)
        
        # Should be forbidden for regular users
        self.assertEqual(response.status_code, status.HTTP_403_FORbidden)
    
    def test_regular_user_cannot_access_user_management(self):
        """Test that regular users cannot access user management."""
        url = '/api/v1/admin_panel/users/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_403_FORbidden)
    
    def test_regular_user_cannot_access_support_tickets(self):
        """Test that regular users cannot access support tickets."""
        url = '/api/v1/admin_panel/tickets/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_403_FORbidden)
