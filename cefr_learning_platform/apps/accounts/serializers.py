"""
Serializers for accounts app.
"""
from rest_framework import serializers
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from .models import (
    User, UserProfile, UserGoal, UserActivity, PlacementTest, OnboardingStep,
    EmailVerification, LoginHistory, UserSession, PasswordReset, TwoFactorAuth,
    SocialAccount, UserReferral
)


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration."""
    password = serializers.CharField(write_only=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'email', 'username', 'password', 'password_confirm',
            'first_name', 'last_name', 'date_of_birth', 'country'
        ]
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        # UserProfile signal orqali avtomatik yaratadi
        return user


class UserLoginSerializer(serializers.Serializer):
    """Serializer for user login."""
    email = serializers.EmailField()
    password = serializers.CharField()
    
    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')
        
        if email and password:
            user = authenticate(request=self.context.get('request'),
                            username=email, password=password)
            if not user:
                raise serializers.ValidationError('Invalid credentials')
            if not user.is_active:
                raise serializers.ValidationError('User account is disabled')
            attrs['user'] = user
            return attrs
        else:
            raise serializers.ValidationError('Must include email and password')


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile."""
    full_name = serializers.ReadOnlyField()
    level_progress = serializers.ReadOnlyField()
    is_premium_active = serializers.ReadOnlyField()
    
    class Meta:
        model = User
        fields = [
            'id', 'email', 'username', 'first_name', 'last_name', 'full_name',
            'date_of_birth', 'phone', 'country', 'city', 'avatar', 'bio',
            'role', 'current_level', 'target_level', 'daily_goal_minutes',
            'grammar_score', 'vocabulary_score', 'reading_score',
            'writing_score', 'listening_score', 'speaking_score',
            'coins', 'xp_points', 'current_streak', 'longest_streak',
            'is_premium', 'is_premium_active', 'premium_until',
            'notification_enabled', 'email_notifications', 'dark_mode',
            'interface_language', 'is_verified', 'level_progress',
            'last_activity', 'created_at'
        ]
        read_only_fields = ['id', 'email', 'coins', 'xp_points', 'current_streak',
                          'longest_streak', 'is_premium', 'premium_until',
                          'is_verified', 'last_activity', 'created_at']


class UserSettingsSerializer(serializers.ModelSerializer):
    """Serializer for user settings."""
    class Meta:
        model = User
        fields = [
            'first_name', 'last_name', 'date_of_birth', 'phone', 'country',
            'city', 'bio', 'target_level', 'daily_goal_minutes',
            'notification_enabled', 'email_notifications', 'dark_mode',
            'interface_language'
        ]
    
    def update(self, instance, validated_data):
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance


class ExtendedProfileSerializer(serializers.ModelSerializer):
    """Serializer for extended user profile."""
    user = UserProfileSerializer(read_only=True)
    
    class Meta:
        model = UserProfile
        fields = [
            'user', 'learning_style', 'interests', 'goals', 'timezone',
            'preferred_study_time', 'study_days', 'profile_visibility',
            'show_progress', 'show_achievements'
        ]


class UserGoalSerializer(serializers.ModelSerializer):
    """Serializer for user goals."""
    class Meta:
        model = UserGoal
        fields = [
            'id', 'goal_type', 'target_value', 'target_date',
            'current_progress', 'is_completed', 'completed_at',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'current_progress', 'is_completed',
                          'completed_at', 'created_at', 'updated_at']
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class UserActivitySerializer(serializers.ModelSerializer):
    """Serializer for user activities."""
    class Meta:
        model = UserActivity
        fields = [
            'id', 'activity_type', 'content_type', 'content_id',
            'content_title', 'duration_seconds', 'score',
            'coins_earned', 'xp_earned', 'metadata', 'date', 'created_at'
        ]
        read_only_fields = ['id', 'coins_earned', 'xp_earned', 'date', 'created_at']
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class PasswordChangeSerializer(serializers.Serializer):
    """Serializer for password change."""
    current_password = serializers.CharField()
    new_password = serializers.CharField(validators=[validate_password])
    new_password_confirm = serializers.CharField()
    
    def validate_current_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError('Current password is incorrect')
        return value
    
    def validate(self, attrs):
        if attrs['new_password'] != attrs['new_password_confirm']:
            raise serializers.ValidationError("New passwords don't match")
        return attrs
    
    def save(self):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()
        return user


class PasswordResetSerializer(serializers.Serializer):
    """Serializer for password reset."""
    email = serializers.EmailField()
    
    def validate_email(self, value):
        try:
            User.objects.get(email=value)
        except User.DoesNotExist:
            raise serializers.ValidationError('User with this email does not exist')
        return value


class PasswordResetConfirmSerializer(serializers.Serializer):
    """Serializer for password reset confirmation."""
    token = serializers.UUIDField()
    new_password = serializers.CharField(validators=[validate_password])
    new_password_confirm = serializers.CharField()
    
    def validate(self, attrs):
        if attrs['new_password'] != attrs['new_password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        
        try:
            user = User.objects.get(password_reset_token=attrs['token'])
        except User.DoesNotExist:
            raise serializers.ValidationError('Invalid reset token')
        
        if user.password_reset_expires and user.password_reset_expires < timezone.now():
            raise serializers.ValidationError('Reset token has expired')
        
        attrs['user'] = user
        return attrs
    
    def save(self):
        user = self.validated_data['user']
        user.set_password(self.validated_data['new_password'])
        user.password_reset_token = None
        user.password_reset_expires = None
        user.save()
        return user


class EmailVerificationSerializer(serializers.Serializer):
    """Serializer for email verification."""
    email = serializers.EmailField(required=True)
    token = serializers.UUIDField(required=False)
    code = serializers.CharField(max_length=6, required=False)
    
    def validate(self, attrs):
        if not attrs.get('token') and not attrs.get('code'):
            raise serializers.ValidationError("Either token or code is required")
        return attrs
    
    def validate_token(self, value):
        try:
            user = User.objects.get(email_verification_token=value)
            if user.is_verified:
                raise serializers.ValidationError('Email already verified')
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError('Invalid verification token')
    
    def validate_code(self, value):
        try:
            user = User.objects.get(email_verification_code=value)
            if user.is_verified:
                raise serializers.ValidationError('Email already verified')
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError('Invalid verification code')
    
    def save(self):
        email = self.validated_data['email']
        
        if self.validated_data.get('token'):
            user = User.objects.get(email_verification_token=self.validated_data['token'], email=email)
        else:
            user = User.objects.get(email_verification_code=self.validated_data['code'], email=email)
        
        user.is_verified = True
        user.email_verification_token = None
        user.email_verification_code = None
        user.email_verification_expires = None
        user.save()
        return user


class UserStatsSerializer(serializers.ModelSerializer):
    """Serializer for user statistics."""
    total_study_time = serializers.SerializerMethodField()
    today_study_time = serializers.SerializerMethodField()
    week_study_time = serializers.SerializerMethodField()
    month_study_time = serializers.SerializerMethodField()
    completed_lessons = serializers.SerializerMethodField()
    completed_tests = serializers.SerializerMethodField()
    vocabulary_words = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = [
            'current_level', 'coins', 'xp_points', 'current_streak',
            'longest_streak', 'grammar_score', 'vocabulary_score',
            'reading_score', 'writing_score', 'listening_score',
            'speaking_score', 'total_study_time', 'today_study_time',
            'week_study_time', 'month_study_time', 'completed_lessons',
            'completed_tests', 'vocabulary_words'
        ]
    
    def get_total_study_time(self, obj):
        """Calculate total study time in minutes."""
        activities = UserActivity.objects.filter(user=obj)
        return sum(activity.duration_seconds or 0 for activity in activities) // 60
    
    def get_today_study_time(self, obj):
        """Calculate today's study time in minutes."""
        from django.utils import timezone
        today = timezone.now().date()
        activities = UserActivity.objects.filter(user=obj, date=today)
        return sum(activity.duration_seconds or 0 for activity in activities) // 60
    
    def get_week_study_time(self, obj):
        """Calculate this week's study time in minutes."""
        from django.utils import timezone
        week_ago = timezone.now().date() - timezone.timedelta(days=7)
        activities = UserActivity.objects.filter(user=obj, date__gte=week_ago)
        return sum(activity.duration_seconds or 0 for activity in activities) // 60
    
    def get_month_study_time(self, obj):
        """Calculate this month's study time in minutes."""
        from django.utils import timezone
        month_ago = timezone.now().date() - timezone.timedelta(days=30)
        activities = UserActivity.objects.filter(user=obj, date__gte=month_ago)
        return sum(activity.duration_seconds or 0 for activity in activities) // 60
    
    def get_completed_lessons(self, obj):
        """Count completed lessons."""
        return UserActivity.objects.filter(
            user=obj, activity_type='lesson_complete'
        ).count()
    
    def get_completed_tests(self, obj):
        """Count completed tests."""
        return UserActivity.objects.filter(
            user=obj, activity_type='test_complete'
        ).count()
    
    def get_vocabulary_words(self, obj):
        """Count vocabulary words learned."""
        # This will be implemented when vocabulary app is created
        return 0


class PlacementTestSerializer(serializers.ModelSerializer):
    """Serializer for placement test results."""
    level_assigned_display = serializers.CharField(source='get_level_assigned_display', read_only=True)
    
    class Meta:
        model = PlacementTest
        fields = [
            'id', 'user', 'grammar_score', 'vocabulary_score', 'reading_score',
            'listening_score', 'speaking_score', 'writing_score', 'total_score',
            'level_assigned', 'level_assigned_display', 'test_duration_minutes',
            'questions_answered', 'questions_correct', 'strengths', 'weaknesses',
            'recommended_study_plan', 'started_at', 'completed_at'
        ]
        read_only_fields = ['id', 'user', 'total_score', 'level_assigned', 'completed_at']


class OnboardingStepSerializer(serializers.ModelSerializer):
    """Serializer for onboarding steps."""
    class Meta:
        model = OnboardingStep
        fields = [
            'id', 'user', 'step_number', 'step_name', 'is_completed',
            'responses', 'time_spent_seconds', 'started_at', 'completed_at',
            'created_at'
        ]
        read_only_fields = ['id', 'user', 'created_at']
    


class LoginHistorySerializer(serializers.ModelSerializer):
    """Serializer for login history."""
    class Meta:
        model = LoginHistory
        fields = [
            'id', 'ip_address', 'user_agent', 'device_type', 'browser',
            'location', 'is_successful', 'failure_reason', 'created_at',
            'user'
            'location', 'is_successful', 'failure_reason', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class UserSessionSerializer(serializers.ModelSerializer):
    """Serializer for user sessions."""
    class Meta:
        model = UserSession
        fields = [
            'id', 'session_key', 'ip_address', 'user_agent', 'device_info',
            'is_active', 'last_activity', 'created_at', 'expires_at'
        ]
        read_only_fields = ['id', 'session_key', 'created_at']


class PasswordResetRequestSerializer(serializers.Serializer):
    """Serializer for password reset request."""
    email = serializers.EmailField()
    
    def validate_email(self, value):
        try:
            User.objects.get(email=value)
        except User.DoesNotExist:
            # Don't reveal if email exists for security
            pass
        return value


class PasswordResetConfirmSerializer(serializers.Serializer):
    """Serializer for password reset confirmation."""
    token = serializers.UUIDField()
    new_password = serializers.CharField(validators=[validate_password])
    new_password_confirm = serializers.CharField()
    
    def validate(self, attrs):
        if attrs['new_password'] != attrs['new_password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        
        try:
            reset = PasswordReset.objects.get(token=attrs['token'])
            if reset.is_used:
                raise serializers.ValidationError('Reset token already used')
            if reset.is_expired():
                raise serializers.ValidationError('Reset token has expired')
            attrs['reset'] = reset
            return attrs
        except PasswordReset.DoesNotExist:
            raise serializers.ValidationError('Invalid reset token')
    
    def save(self):
        reset = self.validated_data['reset']
        user = reset.user
        user.set_password(self.validated_data['new_password'])
        user.save()
        
        reset.is_used = True
        reset.used_at = timezone.now()
        reset.save()
        
        return user


class TwoFactorAuthSerializer(serializers.ModelSerializer):
    """Serializer for two-factor authentication."""
    backup_codes = serializers.ListField(read_only=True)
    
    class Meta:
        model = TwoFactorAuth
        fields = [
            'id', 'is_enabled', 'backup_codes', 'verified_devices',
            'last_verification', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'backup_codes', 'created_at', 'updated_at']


class SocialAccountSerializer(serializers.ModelSerializer):
    """Serializer for social accounts."""
    provider_display = serializers.CharField(source='get_provider_display', read_only=True)
    
    class Meta:
        model = SocialAccount
        fields = [
            'id', 'provider', 'provider_display', 'uid', 'extra_data',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'uid', 'extra_data', 'created_at', 'updated_at']


class UserReferralSerializer(serializers.ModelSerializer):
    """Serializer for user referrals."""
    referrer_email = serializers.CharField(source='referrer.email', read_only=True)
    referred_email = serializers.CharField(source='referred.email', read_only=True)
    
    class Meta:
        model = UserReferral
        fields = [
            'id', 'referrer', 'referrer_email', 'referred', 'referred_email',
            'referral_code', 'bonus_coins', 'is_completed', 'created_at',
            'completed_at'
        ]
        read_only_fields = ['id', 'referrer', 'referred', 'created_at', 'completed_at']


class OnboardingDataSerializer(serializers.Serializer):
    """Serializer for onboarding data collection."""
    goals = serializers.ListField(child=serializers.CharField())
    current_level = serializers.CharField(max_length=2)
    study_time = serializers.IntegerField()
    interests = serializers.ListField(child=serializers.CharField())
    learning_style = serializers.CharField(max_length=20)


class PlacementTestQuestionSerializer(serializers.Serializer):
    """Serializer for placement test questions."""
    id = serializers.IntegerField()
    question = serializers.CharField()
    options = serializers.ListField(child=serializers.CharField())
    question_type = serializers.CharField()
    difficulty = serializers.IntegerField()


class PlacementTestAnswerSerializer(serializers.Serializer):
    """Serializer for placement test answers."""
    question_id = serializers.IntegerField()
    answer = serializers.CharField()
    time_spent = serializers.IntegerField()


class PlacementTestResultSerializer(serializers.Serializer):
    """Serializer for placement test results."""
    total_score = serializers.IntegerField()
    level_assigned = serializers.CharField()
    skill_scores = serializers.JSONField()
    strengths = serializers.ListField()
    weaknesses = serializers.ListField()
    recommendations = serializers.JSONField()


class SocialLoginSerializer(serializers.Serializer):
    """Serializer for social login."""
    provider = serializers.ChoiceField(choices=['google', 'facebook', 'apple'])
    access_token = serializers.CharField()
    id_token = serializers.CharField(required=False)


class TwoFactorSetupSerializer(serializers.Serializer):
    """Serializer for 2FA setup."""
    secret_key = serializers.CharField()
    qr_code = serializers.CharField()
    backup_codes = serializers.ListField(child=serializers.CharField())


class TwoFactorVerifySerializer(serializers.Serializer):
    """Serializer for 2FA verification."""
    code = serializers.CharField(max_length=6)
    backup_code = serializers.CharField(max_length=8, required=False)


class DeviceInfoSerializer(serializers.Serializer):
    """Serializer for device information."""
    user_agent = serializers.CharField()
    ip_address = serializers.IPAddressField()
    device_type = serializers.CharField()
    browser = serializers.CharField()
    location = serializers.CharField(required=False)


class ReferralCreateSerializer(serializers.Serializer):
    """Serializer for creating referral."""
    referral_code = serializers.CharField(max_length=20)
    email = serializers.EmailField()


class UserPreferencesSerializer(serializers.Serializer):
    """Serializer for user preferences."""
    language = serializers.CharField(max_length=10)
    timezone = serializers.CharField(max_length=50)
    notification_email = serializers.BooleanField()
    notification_push = serializers.BooleanField()
    theme = serializers.CharField(max_length=20)
    auto_play_audio = serializers.BooleanField()
    show_translations = serializers.BooleanField()


class SecuritySettingsSerializer(serializers.Serializer):
    """Serializer for security settings."""
    two_factor_enabled = serializers.BooleanField()
    email_login_alerts = serializers.BooleanField()
    session_timeout_hours = serializers.IntegerField()
    require_password_change = serializers.BooleanField()
    login_history_retention_days = serializers.IntegerField()
