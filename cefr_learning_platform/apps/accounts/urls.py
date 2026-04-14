"""
URL configuration for accounts app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from . import views

app_name = 'accounts'

urlpatterns = [
    # Authentication
    path('register/', views.RegisterView.as_view(), name='register'),
    path('login/', views.LoginView.as_view(), name='login'),
    path('logout/', views.LogoutView.as_view(), name='logout'),
    path('refresh/', views.TokenRefreshView.as_view(), name='token_refresh'),
    
    # Email Verification
    path('verify-email/', views.EmailVerificationView.as_view(), name='verify_email'),
    path('resend-verification/', views.ResendVerificationView.as_view(), name='resend_verification'),
    
    # Password Management
    path('reset-password/', views.PasswordResetView.as_view(), name='reset_password'),
    path('reset-password-confirm/', views.PasswordResetConfirmView.as_view(), name='reset_password_confirm'),
    path('change-password/', views.PasswordChangeView.as_view(), name='change_password'),
    
    # User Profile
    path('me/', views.CurrentUserView.as_view(), name='current_user'),
    path('me/profile/', views.UserSettingsView.as_view(), name='user_settings'),
    path('me/extended-profile/', views.ExtendedProfileView.as_view(), name='extended_profile'),
    path('me/stats/', views.UserStatsView.as_view(), name='user_stats'),
    path('me/dashboard/', views.user_dashboard, name='user_dashboard'),
    path('me/update-streak/', views.update_streak, name='update_streak'),
    
    # User Search
    path('search/', views.user_search, name='user_search'),
    
    # Goals
    path('me/goals/', views.UserGoalsListView.as_view(), name='user_goals_list'),
    path('me/goals/<int:pk>/', views.UserGoalsDetailView.as_view(), name='user_goals_detail'),
    
    # Activities
    path('me/activities/', views.UserActivitiesListView.as_view(), name='user_activities'),
    
    # Onboarding
    path('onboarding/start/', views.start_onboarding, name='start_onboarding'),
    path('onboarding/step/<int:step_number>/', views.submit_onboarding_step, name='submit_onboarding_step'),
    path('onboarding/progress/', views.onboarding_progress, name='onboarding_progress'),
    
    # Placement Test
    path('placement-test/start/', views.start_placement_test, name='start_placement_test'),
    path('placement-test/submit/<int:test_id>/', views.submit_placement_test, name='submit_placement_test'),
    
    # Social Authentication
    path('social/login/', views.social_login, name='social_login'),
    
    # Two-Factor Authentication
    path('2fa/setup/', views.setup_two_factor, name='setup_two_factor'),
    path('2fa/verify/', views.verify_two_factor, name='verify_two_factor'),
    
    # Session Management
    path('sessions/active/', views.active_sessions, name='active_sessions'),
    path('sessions/logout-all/', views.logout_all_sessions, name='logout_all_sessions'),
    
    # Referral System
    path('referral/create/', views.create_referral, name='create_referral'),
    path('referral/my/', views.user_referrals, name='user_referrals'),
    
    # Preferences and Settings
    path('preferences/', views.user_preferences, name='user_preferences'),
    path('security/', views.security_settings, name='security_settings'),
    path('login-history/', views.login_history, name='login_history'),
]
