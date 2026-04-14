"""
URL configuration for profile and settings app.
"""
from django.urls import path
from . import views

app_name = 'profile'

urlpatterns = [
    # Profile
    path('profile/', views.UserProfileView.as_view(), name='user_profile'),
    path('profile/update/', views.UpdateProfileView.as_view(), name='update_profile'),
    path('profile/photo/upload/', views.upload_profile_photo, name='upload_profile_photo'),
    path('profile/photo/remove/', views.remove_profile_photo, name='remove_profile_photo'),
    
    # Settings
    path('settings/', views.UserSettingsView.as_view(), name='user_settings'),
    path('settings/update/', views.UpdateSettingsView.as_view(), name='update_settings'),
    path('settings/password/', views.ChangePasswordView.as_view(), name='change_password'),
    path('settings/email/', views.ChangeEmailView.as_view(), name='change_email'),
    
    # Preferences
    path('preferences/notifications/', views.UpdateNotificationPreferencesView.as_view(), name='update_notifications'),
    path('preferences/learning/', views.UpdateLearningPreferencesView.as_view(), name='update_learning_preferences'),
    path('preferences/display/', views.UpdateDisplaySettingsView.as_view(), name='update_display_settings'),
    path('preferences/privacy/', views.UpdatePrivacySettingsView.as_view(), name='update_privacy_settings'),
    path('preferences/data/', views.UpdateDataManagementView.as_view(), name='update_data_management'),
    
    # Goals
    path('goals/', views.UserGoalListView.as_view(), name='goals_list'),
    path('goals/<int:pk>/', views.UserGoalDetailView.as_view(), name='goal_detail'),
    path('goals/<int:pk>/complete/', views.CompleteGoalView.as_view(), name='complete_goal'),
    
    # Sessions
    path('sessions/', views.UserSessionListView.as_view(), name='sessions_list'),
    path('sessions/logout-all/', views.logout_all_sessions, name='logout_all_sessions'),
    
    # Connected Accounts
    path('accounts/', views.ConnectedAccountListView.as_view(), name='connected_accounts'),
    
    # Activity
    path('activity/', views.UserActivityLogListView.as_view(), name='activity_log'),
    
    # Storage
    path('storage/', views.UserStorageView.as_view(), name='user_storage'),
    
    # Subscription
    path('subscription/', views.UserSubscriptionView.as_view(), name='user_subscription'),
    
    # Statistics
    path('stats/', views.profile_stats, name='profile_stats'),
]
