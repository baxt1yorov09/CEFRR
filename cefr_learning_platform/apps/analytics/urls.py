"""
URL configuration for admin panel app.
"""
from django.urls import path
from . import views

app_name = 'admin_panel'

urlpatterns = [
    # Dashboard
    path('dashboard/', views.DashboardStatsView.as_view(), name='dashboard_stats'),
    
    # User Management
    path('users/', views.UserManagementView.as_view(), name='user_list'),
    path('users/<int:pk>/', views.UserDetailView.as_view(), name='user_detail'),
    path('users/search/', views.search_users, name='search_users'),
    path('users/bulk-action/', views.bulk_user_action, name='bulk_user_action'),
    
    # Support Tickets
    path('tickets/', views.SupportTicketListView.as_view(), name='ticket_list'),
    path('tickets/<int:pk>/', views.SupportTicketDetailView.as_view(), name='ticket_detail'),
    path('tickets/<int:ticket_id>/replies/', views.TicketReplyListView.as_view(), name='ticket_replies'),
    
    # Content Reports
    path('reports/', views.ContentReportListView.as_view(), name='report_list'),
    path('reports/<int:pk>/', views.ContentReportDetailView.as_view(), name='report_detail'),
    
    # System Alerts
    path('alerts/', views.SystemAlertListView.as_view(), name='alert_list'),
    
    # Analytics
    path('analytics/', views.PlatformAnalyticsView.as_view(), name='analytics'),
    
    # Content Moderation
    path('moderation/', views.ContentModerationQueueView.as_view(), name='moderation_queue'),
    
    # Notifications
    path('notifications/', views.AdminNotificationListView.as_view(), name='notification_list'),
    path('notifications/<int:notification_id>/read/', views.mark_notification_read, name='mark_notification_read'),
    
    # System
    path('system/health/', views.system_health, name='system_health'),
    path('system/activity/', views.admin_activity_log, name='activity_log'),
]
