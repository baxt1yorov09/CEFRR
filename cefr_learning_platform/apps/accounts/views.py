"""
Views for accounts app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView
from django.contrib.auth import login, logout
from django.utils import timezone
from django.core.mail import send_mail
from django.conf import settings
from django.urls import reverse
from django.db.models import Q, Count, Avg
from django.http import HttpResponse
from drf_spectacular.utils import extend_schema, OpenApiParameter
from drf_spectacular.types import OpenApiTypes
import random
from datetime import timedelta

from .models import (
    User, UserProfile, UserGoal, UserActivity, PlacementTest, OnboardingStep,
    EmailVerification, LoginHistory, UserSession, PasswordReset, TwoFactorAuth,
    SocialAccount, UserReferral
)
from .serializers import (
    UserRegistrationSerializer, UserLoginSerializer, UserProfileSerializer,
    UserSettingsSerializer, ExtendedProfileSerializer, UserGoalSerializer,
    UserActivitySerializer, PasswordChangeSerializer, PasswordResetSerializer,
    PasswordResetConfirmSerializer, EmailVerificationSerializer, UserStatsSerializer,
    PlacementTestSerializer, OnboardingStepSerializer, LoginHistorySerializer,
    UserSessionSerializer, PasswordResetRequestSerializer, PasswordResetConfirmSerializer,
    TwoFactorAuthSerializer, SocialAccountSerializer, UserReferralSerializer,
    OnboardingDataSerializer, PlacementTestQuestionSerializer, PlacementTestAnswerSerializer,
    PlacementTestResultSerializer, SocialLoginSerializer, TwoFactorSetupSerializer,
    TwoFactorVerifySerializer, DeviceInfoSerializer, ReferralCreateSerializer,
    UserPreferencesSerializer, SecuritySettingsSerializer
)


class RegisterView(generics.CreateAPIView):
    """User registration endpoint."""
    serializer_class = UserRegistrationSerializer
    permission_classes = [permissions.AllowAny]
    
    def create(self, request, *args, **kwargs):
        print(f"Request data: {request.data}")  # Debug line
        try:
            serializer = self.get_serializer(data=request.data)
            if not serializer.is_valid():
                print(f"Serializer errors: {serializer.errors}")  # Debug line
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            user = serializer.save()
            print(f"User created: {user}")  # Debug line
            
            # Generate JWT tokens
            refresh = RefreshToken.for_user(user)
            print(f"Tokens generated: {refresh}")  # Debug line
            
            # Send verification email
            self.send_verification_email(user)
            print("Verification email sent")  # Debug line
            
            return Response({
                'user': UserProfileSerializer(user).data,
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'message': 'Registration successful. Please check your email for verification.'
            }, status=status.HTTP_201_CREATED)
        except Exception as e:
            print(f"Exception occurred: {e}")  # Debug line
            import traceback
            print(f"Traceback: {traceback.format_exc()}")  # Debug line
            return Response(
                {'error': str(e)}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
    
    def send_verification_email(self, user):
        """Send email verification link."""
        verification_url = f"{settings.FRONTEND_URL}/verify-email/{user.email_verification_token}"
        
        send_mail(
            subject='Verify your email address',
            message=f'''
            Hi {user.first_name},
            
            Please click the link below to verify your email address:
            {verification_url}
            
            This link will expire in 24 hours.
            
            Best regards,
            CEFR Learning Platform Team
            ''',
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=True,
        )


class LoginView(generics.GenericAPIView):
    """User login endpoint."""
    serializer_class = UserLoginSerializer
    permission_classes = [permissions.AllowAny]
    
    @extend_schema(
        responses={200: UserProfileSerializer},
        description="Login with email and password"
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        
        # Update streak
        user.update_streak()
        
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            activity_type='login',
            coins_earned=5 if user.current_streak == 1 else 0,  # Daily login bonus
            xp_earned=10 if user.current_streak == 1 else 0,
        )
        
        return Response({
            'user': UserProfileSerializer(user).data,
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        })


class LogoutView(generics.GenericAPIView):
    """User logout endpoint."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        try:
            refresh_token = request.data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response({'message': 'Logout successful'}, status=status.HTTP_200_OK)
        except Exception:
            return Response({'error': 'Invalid token'}, status=status.HTTP_400_BAD_REQUEST)


class CurrentUserView(generics.RetrieveUpdateAPIView):
    """Get current user profile."""
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class UserSettingsView(generics.RetrieveUpdateAPIView):
    """Update user settings."""
    serializer_class = UserSettingsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class ExtendedProfileView(generics.RetrieveUpdateAPIView):
    """Get/update extended user profile."""
    serializer_class = ExtendedProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        profile, created = UserProfile.objects.get_or_create(user=self.request.user)
        return profile


class UserStatsView(generics.RetrieveAPIView):
    """Get user statistics."""
    serializer_class = UserStatsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user


class UserGoalsListView(generics.ListCreateAPIView):
    """List and create user goals."""
    serializer_class = UserGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserGoal.objects.filter(user=self.request.user, is_active=True)


class UserGoalsDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete user goal."""
    serializer_class = UserGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserGoal.objects.filter(user=self.request.user)


class UserActivitiesListView(generics.ListAPIView):
    """List user activities."""
    serializer_class = UserActivitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserActivity.objects.filter(user=self.request.user)
        
        # Filter by activity type
        activity_type = self.request.query_params.get('activity_type')
        if activity_type:
            queryset = queryset.filter(activity_type=activity_type)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        if end_date:
            queryset = queryset.filter(date__lte=end_date)
        
        return queryset.order_by('-created_at')


class PasswordChangeView(generics.GenericAPIView):
    """Change user password."""
    serializer_class = PasswordChangeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'message': 'Password changed successfully'})


class PasswordResetView(generics.GenericAPIView):
    """Request password reset."""
    serializer_class = PasswordResetSerializer
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = User.objects.get(email=serializer.validated_data['email'])
        user.password_reset_token = User.objects.make_random_password(length=32)
        user.password_reset_expires = timezone.now() + timezone.timedelta(hours=24)
        user.save()
        
        # Send reset email
        reset_url = f"{settings.FRONTEND_URL}/reset-password/{user.password_reset_token}"
        
        send_mail(
            subject='Reset your password',
            message=f'''
            Hi {user.first_name},
            
            Please click the link below to reset your password:
            {reset_url}
            
            This link will expire in 24 hours.
            
            Best regards,
            CEFR Learning Platform Team
            ''',
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=True,
        )
        
        return Response({'message': 'Password reset email sent'})


class PasswordResetConfirmView(generics.GenericAPIView):
    """Confirm password reset."""
    serializer_class = PasswordResetConfirmSerializer
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'message': 'Password reset successfully'})


class ResendVerificationView(generics.GenericAPIView):
    """Resend email verification code."""
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, *args, **kwargs):
        print(f"Resend verification request data: {request.data}")  # Debug line
        email = request.data.get('email')
        if not email:
            return Response({'error': 'Email is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            user = User.objects.get(email=email)
            print(f"User found: {user}")  # Debug line
            if user.is_verified:
                return Response({'error': 'Email is already verified'}, status=status.HTTP_400_BAD_REQUEST)
            
            # Generate new verification code
            verification_code = str(random.randint(100000, 999999))
            user.email_verification_code = verification_code
            user.email_verification_expires = timezone.now() + timedelta(minutes=10)
            user.save()
            print(f"Verification code generated: {verification_code}")  # Debug line
            
            # Send email with code
            send_mail(
                subject='Verify your email address',
                message=f'''
                Hi {user.first_name},
                
                Your verification code is: {verification_code}
                
                This code will expire in 10 minutes.
                
                Best regards,
                CEFR Learning Platform Team
                ''',
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[user.email],
                fail_silently=False,
            )
            
            return Response({'message': 'Verification code sent to your email'}, status=status.HTTP_200_OK)
            
        except User.DoesNotExist:
            return Response({'error': 'User with this email does not exist'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': 'Failed to send verification code'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class EmailVerificationView(generics.GenericAPIView):
    """Verify email address."""
    serializer_class = EmailVerificationSerializer
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, *args, **kwargs):
        print(f"Email verification request data: {request.data}")  # Debug line
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            print(f"Serializer errors: {serializer.errors}")  # Debug line
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        user = serializer.save()
        print(f"User verified: {user}")  # Debug line
        return Response({'message': 'Email verified successfully'})


@extend_schema(
    parameters=[
        OpenApiParameter(
            name='q',
            type=OpenApiTypes.STR,
            description='Search query',
            required=False
        ),
        OpenApiParameter(
            name='role',
            type=OpenApiTypes.STR,
            description='Filter by role',
            required=False
        ),
        OpenApiParameter(
            name='level',
            type=OpenApiTypes.STR,
            description='Filter by CEFR level',
            required=False
        ),
    ],
    responses={200: UserProfileSerializer(many=True)}
)
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_search(request):
    """Search for users."""
    query = request.GET.get('q', '')
    role = request.GET.get('role', '')
    level = request.GET.get('level', '')
    
    users = User.objects.filter(is_active=True)
    
    if query:
        users = users.filter(
            Q(email__icontains=query) |
            Q(username__icontains=query) |
            Q(first_name__icontains=query) |
            Q(last_name__icontains=query)
        )
    
    if role:
        users = users.filter(role=role)
    
    if level:
        users = users.filter(current_level=level)
    
    # Exclude current user
    users = users.exclude(id=request.user.id)
    
    serializer = UserProfileSerializer(users[:20], many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_dashboard(request):
    """Get user dashboard data."""
    user = request.user
    
    # Get recent activities
    recent_activities = UserActivity.objects.filter(
        user=user
    ).order_by('-created_at')[:10]
    
    # Get active goals
    active_goals = UserGoal.objects.filter(
        user=user, is_active=True
    ).order_by('target_date')[:5]
    
    # Get weekly progress
    from django.utils import timezone
    week_ago = timezone.now().date() - timezone.timedelta(days=7)
    weekly_activities = UserActivity.objects.filter(
        user=user, date__gte=week_ago
    )
    
    # Calculate weekly stats
    weekly_coins = weekly_activities.aggregate(
        total=Count('coins_earned')
    )['total'] or 0
    
    weekly_xp = weekly_activities.aggregate(
        total=Count('xp_earned')
    )['total'] or 0
    
    weekly_study_time = sum(
        activity.duration_seconds or 0 for activity in weekly_activities
    ) // 60
    
    return Response({
        'user': UserProfileSerializer(user).data,
        'recent_activities': UserActivitySerializer(recent_activities, many=True).data,
        'active_goals': UserGoalSerializer(active_goals, many=True).data,
        'weekly_stats': {
            'coins_earned': weekly_coins,
            'xp_earned': weekly_xp,
            'study_time_minutes': weekly_study_time,
            'activities_count': weekly_activities.count()
        }
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_streak(request):
    """Update user learning streak."""
    user = request.user
    user.update_streak()
    
    return Response({
        'current_streak': user.current_streak,
        'longest_streak': user.longest_streak,
        'last_activity': user.last_activity
    })


# Onboarding and Placement Test Views

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def start_onboarding(request):
    """Start user onboarding process."""
    user = request.user
    
    # Create onboarding steps
    steps = [
        {'step_number': 1, 'step_name': 'Goals Selection'},
        {'step_number': 2, 'step_name': 'Current Level Assessment'},
        {'step_number': 3, 'step_name': 'Study Time Commitment'},
        {'step_number': 4, 'step_name': 'Interests Selection'},
        {'step_number': 5, 'step_name': 'Learning Style Preference'},
    ]
    
    for step_data in steps:
        OnboardingStep.objects.get_or_create(
            user=user,
            step_number=step_data['step_number'],
            defaults={'step_name': step_data['step_name']}
        )
    
    return Response({'message': 'Onboarding started', 'total_steps': len(steps)})


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def submit_onboarding_step(request, step_number):
    """Submit onboarding step data."""
    user = request.user
    
    try:
        step = OnboardingStep.objects.get(user=user, step_number=step_number)
    except OnboardingStep.DoesNotExist:
        return Response({'error': 'Invalid step number'}, status=status.HTTP_404_NOT_FOUND)
    
    # Update step data
    step.responses = request.data.get('responses', {})
    step.time_spent_seconds = request.data.get('time_spent_seconds', 0)
    step.is_completed = True
    step.completed_at = timezone.now()
    step.save()
    
    return Response({'message': f'Step {step_number} completed successfully'})


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def onboarding_progress(request):
    """Get onboarding progress."""
    user = request.user
    
    steps = OnboardingStep.objects.filter(user=user).order_by('step_number')
    completed_steps = steps.filter(is_completed=True).count()
    total_steps = steps.count()
    
    return Response({
        'total_steps': total_steps,
        'completed_steps': completed_steps,
        'progress_percentage': (completed_steps / total_steps * 100) if total_steps > 0 else 0,
        'steps': OnboardingStepSerializer(steps, many=True).data
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def start_placement_test(request):
    """Start placement test."""
    user = request.user
    
    # Check if user already has a placement test
    if PlacementTest.objects.filter(user=user).exists():
        return Response({'error': 'Placement test already completed'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Create placement test record
    test = PlacementTest.objects.create(
        user=user,
        started_at=timezone.now()
    )
    
    # Generate test questions (mock implementation)
    questions = generate_placement_test_questions()
    
    return Response({
        'test_id': test.id,
        'questions': questions,
        'duration_minutes': 30,
        'total_questions': len(questions)
    })


def generate_placement_test_questions():
    """Generate placement test questions (mock implementation)."""
    questions = []
    
    # Grammar questions
    for i in range(10):
        questions.append({
            'id': i + 1,
            'question': f'Grammar question {i + 1}',
            'options': ['A', 'B', 'C', 'D'],
            'question_type': 'multiple_choice',
            'difficulty': i // 3 + 1
        })
    
    # Vocabulary questions
    for i in range(10, 20):
        questions.append({
            'id': i + 1,
            'question': f'Vocabulary question {i + 1}',
            'options': ['A', 'B', 'C', 'D'],
            'question_type': 'multiple_choice',
            'difficulty': (i - 10) // 3 + 1
        })
    
    # Reading comprehension
    for i in range(20, 30):
        questions.append({
            'id': i + 1,
            'question': f'Reading question {i + 1}',
            'options': ['A', 'B', 'C', 'D'],
            'question_type': 'multiple_choice',
            'difficulty': (i - 20) // 3 + 1
        })
    
    # Listening questions
    for i in range(30, 35):
        questions.append({
            'id': i + 1,
            'question': f'Listening question {i + 1}',
            'options': ['A', 'B', 'C', 'D'],
            'question_type': 'multiple_choice',
            'difficulty': (i - 30) // 2 + 1
        })
    
    # Speaking questions
    for i in range(35, 38):
        questions.append({
            'id': i + 1,
            'question': f'Speaking question {i + 1}',
            'options': [],
            'question_type': 'speaking',
            'difficulty': (i - 35) + 1
        })
    
    # Writing questions
    for i in range(38, 40):
        questions.append({
            'id': i + 1,
            'question': f'Writing question {i + 1}',
            'options': [],
            'question_type': 'writing',
            'difficulty': (i - 38) + 1
        })
    
    return questions


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def submit_placement_test(request, test_id):
    """Submit placement test answers."""
    user = request.user
    
    try:
        test = PlacementTest.objects.get(id=test_id, user=user)
    except PlacementTest.DoesNotExist:
        return Response({'error': 'Invalid test ID'}, status=status.HTTP_404_NOT_FOUND)
    
    answers = request.data.get('answers', [])
    
    # Calculate scores (mock implementation)
    scores = calculate_placement_scores(answers)
    
    # Update test with scores
    test.grammar_score = scores['grammar']
    test.vocabulary_score = scores['vocabulary']
    test.reading_score = scores['reading']
    test.listening_score = scores['listening']
    test.speaking_score = scores['speaking']
    test.writing_score = scores['writing']
    test.questions_answered = len(answers)
    test.questions_correct = scores['correct_answers']
    test.test_duration_minutes = (timezone.now() - test.started_at).total_seconds() // 60
    
    test.calculate_total_score()
    test.assign_cefr_level()
    
    # Generate recommendations
    test.strengths = scores['strengths']
    test.weaknesses = scores['weaknesses']
    test.recommended_study_plan = generate_study_plan(test.level_assigned)
    
    return Response({
        'total_score': test.total_score,
        'level_assigned': test.level_assigned,
        'skill_scores': {
            'grammar': test.grammar_score,
            'vocabulary': test.vocabulary_score,
            'reading': test.reading_score,
            'listening': test.listening_score,
            'speaking': test.speaking_score,
            'writing': test.writing_score
        },
        'strengths': test.strengths,
        'weaknesses': test.weaknesses,
        'recommendations': test.recommended_study_plan
    })


def calculate_placement_scores(answers):
    """Calculate placement test scores (mock implementation)."""
    import random
    
    # Mock scoring logic
    total_answers = len(answers)
    correct_answers = int(total_answers * 0.75)  # 75% accuracy
    
    return {
        'grammar': random.randint(60, 90),
        'vocabulary': random.randint(65, 85),
        'reading': random.randint(70, 90),
        'listening': random.randint(55, 80),
        'speaking': random.randint(50, 75),
        'writing': random.randint(60, 85),
        'correct_answers': correct_answers,
        'strengths': ['Grammar', 'Vocabulary'],
        'weaknesses': ['Speaking', 'Listening']
    }


def generate_study_plan(level):
    """Generate study plan based on CEFR level."""
    plans = {
        'A1': {
            'daily_minutes': 30,
            'focus_areas': ['Basic Vocabulary', 'Simple Grammar', 'Pronunciation'],
            'recommended_modules': ['vocabulary', 'speaking', 'reading'],
            'estimated_months': 3
        },
        'A2': {
            'daily_minutes': 45,
            'focus_areas': ['Expanded Vocabulary', 'Complex Sentences', 'Conversations'],
            'recommended_modules': ['vocabulary', 'speaking', 'writing'],
            'estimated_months': 4
        },
        'B1': {
            'daily_minutes': 60,
            'focus_areas': ['Advanced Vocabulary', 'Essay Writing', 'Debates'],
            'recommended_modules': ['writing', 'speaking', 'reading'],
            'estimated_months': 6
        },
        'B2': {
            'daily_minutes': 75,
            'focus_areas': ['Academic Vocabulary', 'Complex Grammar', 'Presentations'],
            'recommended_modules': ['writing', 'speaking', 'tests'],
            'estimated_months': 8
        },
        'C1': {
            'daily_minutes': 90,
            'focus_areas': ['Professional Vocabulary', 'Nuanced Expressions', 'Critical Thinking'],
            'recommended_modules': ['writing', 'reading', 'tests'],
            'estimated_months': 12
        },
        'C2': {
            'daily_minutes': 120,
            'focus_areas': ['Mastery Level Vocabulary', 'Cultural Nuances', 'Advanced Writing'],
            'recommended_modules': ['writing', 'reading', 'tests'],
            'estimated_months': 18
        }
    }
    
    return plans.get(level, plans['A1'])


# Social Authentication Views

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def social_login(request):
    """Social media login endpoint."""
    serializer = SocialLoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    provider = serializer.validated_data['provider']
    access_token = serializer.validated_data['access_token']
    
    # Mock social authentication logic
    user = authenticate_social_user(provider, access_token)
    
    if not user:
        return Response({'error': 'Social authentication failed'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Generate JWT tokens
    refresh = RefreshToken.for_user(user)
    
    # Log activity
    UserActivity.objects.create(
        user=user,
        activity_type='login',
        content_type='social',
        content_id=provider,
        content_title=f'{provider.title()} Login'
    )
    
    return Response({
        'user': UserProfileSerializer(user).data,
        'refresh': str(refresh),
        'access': str(refresh.access_token)
    })


def authenticate_social_user(provider, access_token):
    """Authenticate user via social provider (mock implementation)."""
    # This would integrate with actual social auth libraries
    # For now, return a mock user
    try:
        return User.objects.get(email='social@example.com')
    except User.DoesNotExist:
        return None


# Two-Factor Authentication Views

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def setup_two_factor(request):
    """Setup two-factor authentication."""
    user = request.user
    
    # Create or get 2FA record
    two_factor, created = TwoFactorAuth.objects.get_or_create(user=user)
    
    if created:
        # Generate secret key and backup codes
        import pyotp
        import random
        
        two_factor.secret_key = pyotp.random_base32()
        two_factor.generate_backup_codes()
        two_factor.save()
    
    # Generate QR code URL (mock implementation)
    qr_code_url = f"otpauth://totp/CEFR Platform:{user.email}?secret={two_factor.secret_key}"
    
    return Response({
        'secret_key': two_factor.secret_key,
        'qr_code': qr_code_url,
        'backup_codes': two_factor.backup_codes
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def verify_two_factor(request):
    """Verify two-factor authentication code."""
    user = request.user
    serializer = TwoFactorVerifySerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    try:
        two_factor = TwoFactorAuth.objects.get(user=user)
    except TwoFactorAuth.DoesNotExist:
        return Response({'error': '2FA not set up'}, status=status.HTTP_400_BAD_REQUEST)
    
    code = serializer.validated_data.get('code')
    backup_code = serializer.validated_data.get('backup_code')
    
    # Verify code (mock implementation)
    if verify_totp_code(two_factor.secret_key, code):
        two_factor.last_verification = timezone.now()
        two_factor.save()
        return Response({'message': '2FA verification successful'})
    elif backup_code and backup_code in two_factor.backup_codes:
        two_factor.last_verification = timezone.now()
        two_factor.backup_codes.remove(backup_code)
        two_factor.save()
        return Response({'message': 'Backup code verified'})
    else:
        return Response({'error': 'Invalid code'}, status=status.HTTP_400_BAD_REQUEST)


def verify_totp_code(secret, code):
    """Verify TOTP code (mock implementation)."""
    # This would use pyotp library in real implementation
    return len(code) == 6 and code.isdigit()


# Session Management Views

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def active_sessions(request):
    """Get user's active sessions."""
    user = request.user
    
    sessions = UserSession.objects.filter(
        user=user,
        is_active=True
    ).order_by('-last_activity')
    
    return Response(UserSessionSerializer(sessions, many=True).data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def logout_all_sessions(request):
    """Logout all user sessions."""
    user = request.user
    
    # Deactivate all sessions
    UserSession.objects.filter(user=user).update(is_active=False)
    
    return Response({'message': 'All sessions logged out'})


# Referral System Views

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def create_referral(request):
    """Create user referral."""
    serializer = ReferralCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    referral_code = serializer.validated_data['referral_code']
    email = serializer.validated_data['email']
    
    try:
        referrer = User.objects.get(referral_code=referral_code)
    except User.DoesNotExist:
        return Response({'error': 'Invalid referral code'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Check if user already exists
    if User.objects.filter(email=email).exists():
        return Response({'error': 'User already exists'}, status.HTTP_400_BAD_REQUEST)
    
    # Create referral record
    referral = UserReferral.objects.create(
        referrer=referrer,
        referral_code=referral_code
    )
    
    return Response({
        'message': 'Referral created successfully',
        'referral_id': referral.id
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_referrals(request):
    """Get user's referrals."""
    user = request.user
    
    referrals_made = UserReferral.objects.filter(referrer=user)
    referrals_received = UserReferral.objects.filter(referred=user)
    
    return Response({
        'referrals_made': UserReferralSerializer(referrals_made, many=True).data,
        'referrals_received': UserReferralSerializer(referrals_received, many=True).data,
        'total_referrals': referrals_made.count(),
        'completed_referrals': referrals_made.filter(is_completed=True).count()
    })


# Preferences and Settings Views

@api_view(['GET', 'POST'])
@permission_classes([permissions.IsAuthenticated])
def user_preferences(request):
    """Get or update user preferences."""
    user = request.user
    
    if request.method == 'GET':
        # Get current preferences
        preferences = {
            'language': user.interface_language,
            'timezone': getattr(user.profile, 'timezone', 'UTC'),
            'notification_email': user.email_notifications,
            'notification_push': user.notification_enabled,
            'theme': 'dark' if user.dark_mode else 'light',
            'auto_play_audio': False,  # Would be stored in profile
            'show_translations': True   # Would be stored in profile
        }
        return Response(preferences)
    
    else:
        # Update preferences
        serializer = UserPreferencesSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update user fields
        if 'language' in serializer.validated_data:
            user.interface_language = serializer.validated_data['language']
        if 'notification_email' in serializer.validated_data:
            user.email_notifications = serializer.validated_data['notification_email']
        if 'notification_push' in serializer.validated_data:
            user.notification_enabled = serializer.validated_data['notification_push']
        if 'theme' in serializer.validated_data:
            user.dark_mode = serializer.validated_data['theme'] == 'dark'
        
        user.save()
        
        return Response({'message': 'Preferences updated successfully'})


@api_view(['GET', 'POST'])
@permission_classes([permissions.IsAuthenticated])
def security_settings(request):
    """Get or update security settings."""
    user = request.user
    
    if request.method == 'GET':
        # Get current security settings
        two_factor = TwoFactorAuth.objects.filter(user=user).first()
        
        settings = {
            'two_factor_enabled': two_factor.is_enabled if two_factor else False,
            'email_login_alerts': True,  # Would be stored in profile
            'session_timeout_hours': 24,
            'require_password_change': False,
            'login_history_retention_days': 90
        }
        return Response(settings)
    
    else:
        # Update security settings
        serializer = SecuritySettingsSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update 2FA settings
        if 'two_factor_enabled' in serializer.validated_data:
            two_factor, created = TwoFactorAuth.objects.get_or_create(user=user)
            two_factor.is_enabled = serializer.validated_data['two_factor_enabled']
            two_factor.save()
        
        return Response({'message': 'Security settings updated successfully'})


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def login_history(request):
    """Get user's login history."""
    user = request.user
    
    history = LoginHistory.objects.filter(user=user).order_by('-created_at')[:50]
    
    return Response(LoginHistorySerializer(history, many=True).data)
