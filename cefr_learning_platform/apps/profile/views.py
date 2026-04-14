"""
Views for profile and settings app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Sum, Avg
from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    UserProfile, UserSettings, UserGoal, UserSession, ConnectedAccount,
    UserActivityLog, UserStorage, UserSubscription
)
from .serializers import (
    UserProfileSerializer, UserSettingsSerializer, UserGoalSerializer,
    UserGoalCreateSerializer, UserSessionSerializer, ConnectedAccountSerializer,
    UserActivityLogSerializer, UserStorageSerializer, UserSubscriptionSerializer,
    ProfileUpdateSerializer, SettingsUpdateSerializer, PasswordChangeSerializer,
    EmailChangeSerializer, NotificationPreferencesSerializer, LearningPreferencesSerializer,
    DisplaySettingsSerializer, PrivacySettingsSerializer, DataManagementSerializer,
    ProfileStatsSerializer
)

User = get_user_model()


class UserProfileView(generics.RetrieveUpdateAPIView):
    """Get or update user profile."""
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = UserProfile.objects.get_or_create(user=self.request.user)
        return profile


class UserSettingsView(generics.RetrieveUpdateAPIView):
    """Get or update user settings."""
    serializer_class = UserSettingsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        settings, created = UserSettings.objects.get_or_create(user=self.request.user)
        return settings


class UserGoalListView(generics.ListCreateAPIView):
    """List and create user goals."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return UserGoalCreateSerializer
        return UserGoalSerializer
    
    def get_queryset(self):
        return UserGoal.objects.filter(user=self.request.user).order_by('-created_at')


class UserGoalDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Get, update, or delete user goal."""
    serializer_class = UserGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserGoal.objects.filter(user=self.request.user)
    
    def perform_destroy(self, instance):
        """Cancel goal instead of deleting."""
        instance.status = 'cancelled'
        instance.save()


class CompleteGoalView(generics.GenericAPIView):
    """Complete a user goal."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, goal_id):
        try:
            goal = UserGoal.objects.get(id=goal_id, user=request.user)
        except UserGoal.DoesNotExist:
            return Response(
                {'error': 'Goal not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        goal.complete()
        
        return Response({
            'message': 'Goal completed successfully',
            'goal': UserGoalSerializer(goal).data
        })


class UserSessionListView(generics.ListAPIView):
    """List user's active sessions."""
    serializer_class = UserSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserSession.objects.filter(
            user=self.request.user,
            is_active=True
        ).order_by('-last_activity')


class ConnectedAccountListView(generics.ListAPIView):
    """List user's connected accounts."""
    serializer_class = ConnectedAccountSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ConnectedAccount.objects.filter(
            user=self.request.user,
            is_active=True
        ).order_by('-created_at')


class UserActivityLogListView(generics.ListAPIView):
    """List user's recent activity."""
    serializer_class = UserActivityLogSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserActivityLog.objects.filter(
            user=self.request.user
        ).order_by('-created_at')[:50]


class UserStorageView(generics.RetrieveAPIView):
    """Get user's storage information."""
    serializer_class = UserStorageSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        storage, created = UserStorage.objects.get_or_create(user=self.request.user)
        return storage


class UserSubscriptionView(generics.RetrieveAPIView):
    """Get user's subscription information."""
    serializer_class = UserSubscriptionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return UserSubscription.objects.filter(
            user=self.request.user,
            status='active'
        ).order_by('-created_at').first()


class UpdateProfileView(generics.GenericAPIView):
    """Update user profile information."""
    serializer_class = ProfileUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        profile, created = UserProfile.objects.get_or_create(user=request.user)
        
        # Update profile fields
        for field, value in serializer.validated_data.items():
            if hasattr(profile, field):
                setattr(profile, field, value)
        
        profile.save()
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='profile_update',
            description='Profile information updated',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({
            'message': 'Profile updated successfully',
            'profile': UserProfileSerializer(profile).data
        })


class UpdateSettingsView(generics.GenericAPIView):
    """Update user settings."""
    serializer_class = SettingsUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        settings, created = UserSettings.objects.get_or_create(user=request.user)
        
        # Update settings fields
        for field, value in serializer.validated_data.items():
            if hasattr(settings, field):
                setattr(settings, field, value)
        
        settings.save()
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='settings_change',
            description='Settings updated',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({
            'message': 'Settings updated successfully',
            'settings': UserSettingsSerializer(settings).data
        })


class ChangePasswordView(generics.GenericAPIView):
    """Change user password."""
    serializer_class = PasswordChangeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = request.user
        current_password = serializer.validated_data['current_password']
        new_password = serializer.validated_data['new_password']
        
        # Verify current password
        if not user.check_password(current_password):
            return Response(
                {'error': 'Current password is incorrect'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Set new password
        user.set_password(new_password)
        user.save()
        
        # Log activity
        UserActivityLog.objects.create(
            user=user,
            activity_type='password_change',
            description='Password changed',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({'message': 'Password changed successfully'})


class ChangeEmailView(generics.GenericAPIView):
    """Change user email."""
    serializer_class = EmailChangeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = request.user
        new_email = serializer.validated_data['new_email']
        password = serializer.validated_data['password']
        
        # Verify password
        if not user.check_password(password):
            return Response(
                {'error': 'Password is incorrect'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Update email
        old_email = user.email
        user.email = new_email
        user.save()
        
        # Log activity
        UserActivityLog.objects.create(
            user=user,
            activity_type='email_change',
            description=f'Email changed from {old_email} to {new_email}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({'message': 'Email changed successfully'})


class UpdateNotificationPreferencesView(generics.GenericAPIView):
    """Update notification preferences."""
    serializer_class = NotificationPreferencesSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        settings, created = UserSettings.objects.get_or_create(user=request.user)
        
        # Update notification preferences
        for field, value in serializer.validated_data.items():
            if hasattr(settings, field):
                setattr(settings, field, value)
        
        settings.save()
        
        return Response({'message': 'Notification preferences updated'})


class UpdateLearningPreferencesView(generics.GenericAPIView):
    """Update learning preferences."""
    serializer_class = LearningPreferencesSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        settings, created = UserSettings.objects.get_or_create(user=request.user)
        
        # Update learning preferences
        for field, value in serializer.validated_data.items():
            if hasattr(settings, field):
                setattr(settings, field, value)
        
        settings.save()
        
        return Response({'message': 'Learning preferences updated'})


class UpdateDisplaySettingsView(generics.GenericAPIView):
    """Update display settings."""
    serializer_class = DisplaySettingsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        settings, created = UserSettings.objects.get_or_create(user=request.user)
        
        # Update display settings
        for field, value in serializer.validated_data.items():
            if hasattr(settings, field):
                setattr(settings, field, value)
        
        settings.save()
        
        return Response({'message': 'Display settings updated'})


class UpdatePrivacySettingsView(generics.GenericAPIView):
    """Update privacy settings."""
    serializer_class = PrivacySettingsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        profile, created = UserProfile.objects.get_or_create(user=request.user)
        
        # Update privacy settings
        for field, value in serializer.validated_data.items():
            if field == 'allow_messages_from':
                profile.allow_friend_requests = value == 'friends'
            elif hasattr(profile, field):
                setattr(profile, field, value)
        
        profile.save()
        
        return Response({'message': 'Privacy settings updated'})


class UpdateDataManagementView(generics.GenericAPIView):
    """Update data management settings."""
    serializer_class = DataManagementSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        settings, created = UserSettings.objects.get_or_create(user=request.user)
        
        # Update data management settings
        for field, value in serializer.validated_data.items():
            if hasattr(settings, field):
                setattr(settings, field, value)
        
        settings.save()
        
        return Response({'message': 'Data management settings updated'})


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def profile_stats(request):
    """Get comprehensive profile statistics."""
    user = request.user
    
    # Get user stats from gamification app if available
    try:
        from apps.gamification.models import UserStats as GamificationStats
        gamification_stats = GamificationStats.objects.get(user=user)
        total_xp = gamification_stats.total_xp
        current_level = gamification_stats.current_level
        current_coins = gamification_stats.current_coins
        current_streak = gamification_stats.current_streak
        longest_streak = gamification_stats.longest_streak
        total_active_days = gamification_stats.total_active_days
    except:
        total_xp = 0
        current_level = 'A1'
        current_coins = 0
        current_streak = 0
        longest_streak = 0
        total_active_days = 0
    
    # Get profile info
    try:
        profile = UserProfile.objects.get(user=user)
        friends_count = User.objects.filter(
            id__in=[
                f.from_user_id for f in User.objects.get(id=user.id).friendships_sent.filter(status='accepted')
            ] |
            [
                f.to_user_id for f in User.objects.get(id=user.id).friendships_received.filter(status='accepted')
            ]
        ).count()
    except:
        friends_count = 0
    
    # Get activity counts
    from apps.learning.models import Lesson, UserProgress
    from apps.vocabulary.models import UserVocabulary
    from apps.reading.models import UserReadingProgress
    from apps.movies.models import UserMovieProgress
    
    lessons_completed = UserProgress.objects.filter(user=user, is_completed=True).count()
    tests_passed = UserProgress.objects.filter(user=user, is_completed=True).count()
    books_read = UserReadingProgress.objects.filter(user=user, is_completed=True).count()
    movies_watched = UserMovieProgress.objects.filter(user=user, is_completed=True).count()
    words_learned = UserVocabulary.objects.filter(user=user).count()
    
    # Calculate total study time (simplified)
    total_study_minutes = lessons_completed * 30  # Assume 30 minutes per lesson
    
    # Get goals
    goals_completed = UserGoal.objects.filter(user=user, status='completed').count()
    goals_active = UserGoal.objects.filter(user=user, status='active').count()
    
    # Get storage info
    try:
        storage = UserStorage.objects.get(user=user)
        storage_used = storage.used_storage
    except:
        storage_used = 0
    
    # Get subscription info
    subscription = UserSubscription.objects.filter(
        user=user, status='active'
    ).first()
    
    subscription_plan = subscription.plan if subscription else 'free'
    subscription_status = subscription.status if subscription else 'none'
    
    # Calculate days since joined
    days_since_joined = (timezone.now().date() - user.date_joined.date()).days if user.date_joined else 0
    
    data = {
        'total_xp': total_xp,
        'current_level': current_level,
        'current_coins': current_coins,
        'current_streak': current_streak,
        'longest_streak': longest_streak,
        'total_active_days': total_active_days,
        'lessons_completed': lessons_completed,
        'tests_passed': tests_passed,
        'books_read': books_read,
        'movies_watched': movies_watched,
        'words_learned': words_learned,
        'total_study_minutes': total_study_minutes,
        'friends_count': friends_count,
        'forum_posts': 0,  # Would need social app
        'badges_earned': 0,  # Would need gamification app
        'goals_completed': goals_completed,
        'goals_active': goals_active,
        'storage_used': storage_used,
        'subscription_plan': subscription_plan,
        'subscription_status': subscription_status,
        'days_since_joined': days_since_joined
    }
    
    serializer = ProfileStatsSerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def upload_profile_photo(request):
    """Upload profile photo."""
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if 'photo' not in request.FILES:
        return Response(
            {'error': 'No photo file provided'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    photo = request.FILES['photo']
    
    # Validate file type and size
    allowed_types = ['image/jpeg', 'image/png', 'image/gif']
    max_size = 5 * 1024 * 1024  # 5MB
    
    if photo.content_type not in allowed_types:
        return Response(
            {'error': 'Invalid file type. Only JPEG, PNG, and GIF are allowed.'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    if photo.size > max_size:
        return Response(
            {'error': 'File too large. Maximum size is 5MB.'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Delete old photo if exists
    if profile.profile_photo:
        profile.profile_photo.delete()
    
    # Save new photo
    profile.profile_photo = photo
    profile.save()
    
    # Log activity
    UserActivityLog.objects.create(
        user=request.user,
        activity_type='profile_update',
        description='Profile photo updated',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    return Response({
        'message': 'Profile photo uploaded successfully',
        'profile_photo_url': request.build_absolute_uri(profile.profile_photo.url)
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def remove_profile_photo(request):
    """Remove profile photo."""
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if profile.profile_photo:
        profile.profile_photo.delete()
        profile.profile_photo = None
        profile.save()
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='profile_update',
            description='Profile photo removed',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
    
    return Response({'message': 'Profile photo removed successfully'})


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def logout_all_sessions(request):
    """Logout all other sessions."""
    # Deactivate all other sessions for this user
    UserSession.objects.filter(
        user=request.user,
        is_active=True
    ).exclude(
        session_key=request.session.session_key
    ).update(is_active=False)
    
    # Log activity
    UserActivityLog.objects.create(
        user=request.user,
        activity_type='logout',
        description='Logged out all other sessions',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    return Response({'message': 'All other sessions logged out successfully'})


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def delete_account(request):
    """Delete user account."""
    password = request.data.get('password')
    
    if not password:
        return Response(
            {'error': 'Password is required for account deletion'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Verify password
    if not request.user.check_password(password):
        return Response(
            {'error': 'Password is incorrect'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Log final activity
    UserActivityLog.objects.create(
        user=request.user,
        activity_type='account_delete',
        description='Account deleted',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    # Delete user (this will cascade delete all related data)
    request.user.delete()
    
    return Response({'message': 'Account deleted successfully'})
