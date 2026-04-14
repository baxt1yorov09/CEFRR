"""
Serializers for profile and settings app.
"""
from rest_framework import serializers
from django.utils import timezone
from django.contrib.auth import get_user_model
from .models import (
    UserProfile, UserSettings, UserGoal, UserSession, ConnectedAccount,
    UserActivityLog, UserStorage, UserSubscription
)

User = get_user_model()


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile."""
    full_name = serializers.ReadOnlyField()
    display_name = serializers.ReadOnlyField()
    profile_photo_url = serializers.SerializerMethodField()
    age = serializers.SerializerMethodField()
    
    class Meta:
        model = UserProfile
        fields = [
            'id', 'user', 'first_name', 'last_name', 'full_name', 'display_name',
            'date_of_birth', 'gender', 'country', 'city', 'timezone', 'bio',
            'interests', 'profile_photo', 'profile_photo_url', 'current_level',
            'learning_goals', 'target_level', 'native_languages',
            'learning_languages', 'website', 'linkedin', 'instagram',
            'twitter', 'profile_visibility', 'show_online_status',
            'show_activity', 'allow_friend_requests', 'show_study_stats',
            'show_current_level', 'show_badges', 'show_study_time',
            'show_test_scores', 'created_at', 'updated_at'
        ]
    
    def get_profile_photo_url(self, obj):
        """Get profile photo URL."""
        if obj.profile_photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_photo.url)
            return obj.profile_photo.url
        return None
    
    def get_age(self, obj):
        """Calculate user's age."""
        if obj.date_of_birth:
            today = timezone.now().date()
            age = today.year - obj.date_of_birth.year
            if today < obj.date_of_birth.replace(year=today.year):
                age -= 1
            return age
        return None


class UserSettingsSerializer(serializers.ModelSerializer):
    """Serializer for user settings."""
    study_reminder_days_display = serializers.SerializerMethodField()
    
    class Meta:
        model = UserSettings
        fields = [
            'id', 'user', 'email_notifications', 'daily_reminders',
            'weekly_progress_reports', 'friend_requests', 'new_messages',
            'marketing_emails', 'push_notifications', 'streak_reminders',
            'goal_completions', 'friend_activities', 'promotional_offers',
            'in_app_notifications', 'test_results', 'new_badges',
            'leaderboard_changes', 'reminder_time', 'quiet_hours_start',
            'quiet_hours_end', 'interface_language', 'daily_study_reminder',
            'study_reminder_time', 'study_reminder_days',
            'study_reminder_days_display', 'daily_study_time_goal',
            'daily_new_words_goal', 'content_difficulty',
            'default_subtitle', 'second_subtitle', 'auto_pause_unknown_words',
            'theme', 'font_size', 'color_scheme', 'high_contrast_mode',
            'larger_text', 'reduce_animations', 'closed_captions',
            'download_video_quality', 'download_audio_quality',
            'auto_download_lessons', 'auto_download_subtitles',
            'created_at', 'updated_at'
        ]
    
    def get_study_reminder_days_display(self, obj):
        """Get human-readable reminder days."""
        days_map = {
            0: 'Monday', 1: 'Tuesday', 2: 'Wednesday', 3: 'Thursday',
            4: 'Friday', 5: 'Saturday', 6: 'Sunday'
        }
        return [days_map.get(day) for day in obj.study_reminder_days]


class UserGoalSerializer(serializers.ModelSerializer):
    """Serializer for user goals."""
    progress_percentage = serializers.ReadOnlyField()
    is_overdue = serializers.SerializerMethodField()
    days_remaining = serializers.SerializerMethodField()
    
    class Meta:
        model = UserGoal
        fields = [
            'id', 'user', 'goal_type', 'title', 'description',
            'target_value', 'current_value', 'target_date', 'status',
            'progress_percentage', 'is_overdue', 'days_remaining',
            'metadata', 'created_at', 'updated_at', 'completed_at'
        ]
    
    def get_is_overdue(self, obj):
        """Check if goal is overdue."""
        if obj.status == 'active' and obj.target_date:
            return timezone.now().date() > obj.target_date
        return False
    
    def get_days_remaining(self, obj):
        """Calculate days remaining until target date."""
        if obj.target_date:
            delta = obj.target_date - timezone.now().date()
            return max(0, delta.days)
        return None


class UserGoalCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating user goals."""
    class Meta:
        model = UserGoal
        fields = [
            'goal_type', 'title', 'description', 'target_value', 'target_date'
        ]
    
    def validate_target_date(self, value):
        """Validate target date is in the future."""
        if value <= timezone.now().date():
            raise serializers.ValidationError("Target date must be in the future")
        return value


class UserSessionSerializer(serializers.ModelSerializer):
    """Serializer for user sessions."""
    is_current = serializers.SerializerMethodField()
    duration = serializers.SerializerMethodField()
    
    class Meta:
        model = UserSession
        fields = [
            'id', 'user', 'session_key', 'device_type', 'device_name',
            'platform', 'browser', 'ip_address', 'country', 'city',
            'is_active', 'is_current', 'duration', 'last_activity',
            'created_at', 'expires_at'
        ]
    
    def get_is_current(self, obj):
        """Check if this is the current session."""
        request = self.context.get('request')
        if request and hasattr(request, 'session'):
            return obj.session_key == request.session.session_key
        return False
    
    def get_duration(self, obj):
        """Calculate session duration."""
        if obj.last_activity:
            duration = obj.last_activity - obj.created_at
            return int(duration.total_seconds() / 60)  # Return minutes
        return 0


class ConnectedAccountSerializer(serializers.ModelSerializer):
    """Serializer for connected accounts."""
    provider_display = serializers.CharField(source='get_provider_display', read_only=True)
    
    class Meta:
        model = ConnectedAccount
        fields = [
            'id', 'user', 'provider', 'provider_display', 'provider_id',
            'provider_data', 'email', 'name', 'avatar_url', 'is_active',
            'is_verified', 'created_at', 'updated_at', 'last_sync'
        ]


class UserActivityLogSerializer(serializers.ModelSerializer):
    """Serializer for user activity logs."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = UserActivityLog
        fields = [
            'id', 'user', 'user_email', 'activity_type', 'description',
            'ip_address', 'user_agent', 'object_type', 'object_id',
            'metadata', 'created_at'
        ]


class UserStorageSerializer(serializers.ModelSerializer):
    """Serializer for user storage."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    storage_percentage = serializers.ReadOnlyField()
    remaining_storage = serializers.ReadOnlyField()
    storage_used_formatted = serializers.SerializerMethodField()
    storage_limit_formatted = serializers.SerializerMethodField()
    
    class Meta:
        model = UserStorage
        fields = [
            'id', 'user', 'user_email', 'total_storage_limit', 'used_storage',
            'profile_photos', 'lesson_downloads', 'subtitle_downloads',
            'audio_downloads', 'other_files', 'storage_percentage',
            'remaining_storage', 'storage_used_formatted',
            'storage_limit_formatted', 'last_calculated', 'created_at'
        ]
    
    def get_storage_used_formatted(self, obj):
        """Format used storage in human readable format."""
        bytes_used = obj.used_storage
        if bytes_used < 1024:
            return f"{bytes_used} B"
        elif bytes_used < 1024 * 1024:
            return f"{bytes_used / 1024:.1f} KB"
        elif bytes_used < 1024 * 1024 * 1024:
            return f"{bytes_used / (1024 * 1024):.1f} MB"
        else:
            return f"{bytes_used / (1024 * 1024 * 1024):.1f} GB"
    
    def get_storage_limit_formatted(self, obj):
        """Format storage limit in human readable format."""
        bytes_limit = obj.total_storage_limit
        if bytes_limit < 1024:
            return f"{bytes_limit} B"
        elif bytes_limit < 1024 * 1024:
            return f"{bytes_limit / 1024:.1f} KB"
        elif bytes_limit < 1024 * 1024 * 1024:
            return f"{bytes_limit / (1024 * 1024):.1f} MB"
        else:
            return f"{bytes_limit / (1024 * 1024 * 1024):.1f} GB"


class UserSubscriptionSerializer(serializers.ModelSerializer):
    """Serializer for user subscriptions."""
    plan_display = serializers.CharField(source='get_plan_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    is_active = serializers.ReadOnlyField()
    days_remaining = serializers.SerializerMethodField()
    
    class Meta:
        model = UserSubscription
        fields = [
            'id', 'user', 'plan', 'plan_display', 'status', 'status_display',
            'amount', 'currency', 'billing_cycle', 'started_at', 'ends_at',
            'cancelled_at', 'provider', 'provider_subscription_id',
            'features', 'is_active', 'days_remaining', 'created_at',
            'updated_at'
        ]
    
    def get_days_remaining(self, obj):
        """Calculate days remaining until subscription ends."""
        if obj.ends_at:
            delta = obj.ends_at - timezone.now()
            return max(0, delta.days)
        return 0


class ProfileUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating user profile."""
    class Meta:
        model = UserProfile
        fields = [
            'first_name', 'last_name', 'date_of_birth', 'gender', 'country',
            'city', 'timezone', 'bio', 'interests', 'current_level',
            'learning_goals', 'target_level', 'native_languages',
            'learning_languages', 'website', 'linkedin', 'instagram',
            'twitter', 'profile_visibility', 'show_online_status',
            'show_activity', 'allow_friend_requests', 'show_study_stats',
            'show_current_level', 'show_badges', 'show_study_time',
            'show_test_scores'
        ]


class SettingsUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating user settings."""
    class Meta:
        model = UserSettings
        fields = [
            'email_notifications', 'daily_reminders', 'weekly_progress_reports',
            'friend_requests', 'new_messages', 'marketing_emails',
            'push_notifications', 'streak_reminders', 'goal_completions',
            'friend_activities', 'promotional_offers', 'in_app_notifications',
            'test_results', 'new_badges', 'leaderboard_changes',
            'reminder_time', 'quiet_hours_start', 'quiet_hours_end',
            'interface_language', 'daily_study_reminder', 'study_reminder_time',
            'study_reminder_days', 'daily_study_time_goal',
            'daily_new_words_goal', 'content_difficulty',
            'default_subtitle', 'second_subtitle', 'auto_pause_unknown_words',
            'theme', 'font_size', 'color_scheme', 'high_contrast_mode',
            'larger_text', 'reduce_animations', 'closed_captions',
            'download_video_quality', 'download_audio_quality',
            'auto_download_lessons', 'auto_download_subtitles'
        ]


class PasswordChangeSerializer(serializers.Serializer):
    """Serializer for password change."""
    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)
    
    def validate(self, attrs):
        """Validate password change data."""
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError("New passwords don't match")
        return attrs


class EmailChangeSerializer(serializers.Serializer):
    """Serializer for email change."""
    new_email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    
    def validate_new_email(self, value):
        """Validate new email is not already in use."""
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value


class NotificationPreferencesSerializer(serializers.Serializer):
    """Serializer for notification preferences."""
    email_notifications = serializers.BooleanField()
    daily_reminders = serializers.BooleanField()
    weekly_progress_reports = serializers.BooleanField()
    friend_requests = serializers.BooleanField()
    new_messages = serializers.BooleanField()
    marketing_emails = serializers.BooleanField()
    push_notifications = serializers.BooleanField()
    streak_reminders = serializers.BooleanField()
    goal_completions = serializers.BooleanField()
    friend_activities = serializers.BooleanField()
    promotional_offers = serializers.BooleanField()
    in_app_notifications = serializers.BooleanField()
    test_results = serializers.BooleanField()
    new_badges = serializers.BooleanField()
    leaderboard_changes = serializers.BooleanField()


class LearningPreferencesSerializer(serializers.Serializer):
    """Serializer for learning preferences."""
    interface_language = serializers.ChoiceField(choices=[
        ('en', 'English'),
        ('uz', 'Uzbek'),
        ('ru', 'Russian'),
    ])
    content_difficulty = serializers.ChoiceField(choices=[
        ('easy', 'Easy (A1-A2)'),
        ('medium', 'Medium (B1-B2)'),
        ('hard', 'Hard (C1-C2)'),
        ('mixed', 'Mixed (All levels)'),
    ])
    default_subtitle = serializers.ChoiceField(choices=[
        ('en', 'English'),
        ('uz', 'Uzbek'),
        ('ru', 'Russian'),
        ('none', 'None'),
    ])
    second_subtitle = serializers.ChoiceField(choices=[
        ('en', 'English'),
        ('uz', 'Uzbek'),
        ('ru', 'Russian'),
        ('none', 'None'),
    ])
    auto_pause_unknown_words = serializers.BooleanField()


class DisplaySettingsSerializer(serializers.Serializer):
    """Serializer for display settings."""
    theme = serializers.ChoiceField(choices=[
        ('light', 'Light'),
        ('dark', 'Dark'),
        ('auto', 'Auto'),
    ])
    font_size = serializers.ChoiceField(choices=[
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
    ])
    color_scheme = serializers.ChoiceField(choices=[
        ('blue', 'Blue'),
        ('green', 'Green'),
        ('purple', 'Purple'),
        ('orange', 'Orange'),
    ])
    high_contrast_mode = serializers.BooleanField()
    larger_text = serializers.BooleanField()
    reduce_animations = serializers.BooleanField()
    closed_captions = serializers.BooleanField()


class PrivacySettingsSerializer(serializers.Serializer):
    """Serializer for privacy settings."""
    profile_visibility = serializers.ChoiceField(choices=[
        ('public', 'Public'),
        ('friends', 'Friends Only'),
        ('private', 'Private'),
    ])
    show_online_status = serializers.BooleanField()
    show_activity = serializers.BooleanField()
    allow_friend_requests = serializers.BooleanField()
    allow_messages_from = serializers.ChoiceField(choices=[
        ('everyone', 'Everyone'),
        ('friends', 'Friends Only'),
        ('none', 'No One'),
    ])


class DataManagementSerializer(serializers.Serializer):
    """Serializer for data management settings."""
    download_video_quality = serializers.ChoiceField(choices=[
        ('low', 'Low (480p)'),
        ('medium', 'Medium (720p)'),
        ('high', 'High (1080p)'),
    ])
    download_audio_quality = serializers.ChoiceField(choices=[
        ('low', 'Low (128kbps)'),
        ('medium', 'Medium (192kbps)'),
        ('high', 'High (320kbps)'),
    ])
    auto_download_lessons = serializers.BooleanField()
    auto_download_subtitles = serializers.BooleanField()


class ProfileStatsSerializer(serializers.Serializer):
    """Serializer for comprehensive profile statistics."""
    total_xp = serializers.IntegerField()
    current_level = serializers.CharField()
    current_coins = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    total_active_days = serializers.IntegerField()
    lessons_completed = serializers.IntegerField()
    tests_passed = serializers.IntegerField()
    books_read = serializers.IntegerField()
    movies_watched = serializers.IntegerField()
    words_learned = serializers.IntegerField()
    total_study_minutes = serializers.IntegerField()
    friends_count = serializers.IntegerField()
    forum_posts = serializers.IntegerField()
    badges_earned = serializers.IntegerField()
    goals_completed = serializers.IntegerField()
    goals_active = serializers.IntegerField()
    storage_used = serializers.IntegerField()
    subscription_plan = serializers.CharField()
    subscription_status = serializers.CharField()
    days_since_joined = serializers.IntegerField()
