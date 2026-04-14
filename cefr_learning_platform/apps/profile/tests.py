"""
Tests for profile and settings app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    UserProfile, UserSettings, UserGoal, UserSession, ConnectedAccount,
    UserActivityLog, UserStorage, UserSubscription
)

User = get_user_model()


class UserProfileModelTest(TestCase):
    """Test UserProfile model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.profile = UserProfile.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            current_level='B1',
            country='Uzbekistan',
            city='Tashkent'
        )
    
    def test_user_profile_creation(self):
        """Test user profile creation."""
        self.assertEqual(self.profile.user, self.user)
        self.assertEqual(self.profile.first_name, 'John')
        self.assertEqual(self.profile.last_name, 'Doe')
        self.assertEqual(self.profile.current_level, 'B1')
        self.assertEqual(self.profile.country, 'Uzbekistan')
    
    def test_full_name_property(self):
        """Test full name property."""
        self.assertEqual(self.profile.full_name, 'John Doe')
    
    def test_display_name_property(self):
        """Test display name property."""
        self.assertEqual(self.profile.display_name, 'John')


class UserSettingsModelTest(TestCase):
    """Test UserSettings model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.settings = UserSettings.objects.create(
            user=self.user,
            theme='dark',
            email_notifications=True
        )
    
    def test_user_settings_creation(self):
        """Test user settings creation."""
        self.assertEqual(self.settings.user, self.user)
        self.assertEqual(self.settings.theme, 'dark')
        self.assertTrue(self.settings.email_notifications)
    
    def test_study_reminder_days_default(self):
        """Test default study reminder days."""
        self.assertEqual(self.settings.study_reminder_days, [])


class UserGoalModelTest(TestCase):
    """Test UserGoal model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.goal = UserGoal.objects.create(
            user=self.user,
            goal_type='level',
            title='Reach B2 Level',
            target_value=1,
            target_date=timezone.now().date() + timezone.timedelta(days=30)
        )
    
    def test_user_goal_creation(self):
        """Test user goal creation."""
        self.assertEqual(self.goal.user, self.user)
        self.assertEqual(self.goal.goal_type, 'level')
        self.assertEqual(self.goal.title, 'Reach B2 Level')
        self.assertEqual(self.goal.target_value, 1)
        self.assertEqual(self.goal.status, 'active')
    
    def test_progress_percentage(self):
        """Test progress percentage calculation."""
        self.goal.current_value = 5
        self.goal.target_value = 10
        self.assertEqual(self.goal.progress_percentage, 50)
    
    def test_complete_goal(self):
        """Test completing a goal."""
        self.goal.complete()
        self.assertEqual(self.goal.status, 'completed')
        self.assertEqual(self.goal.current_value, self.goal.target_value)
        self.assertIsNotNone(self.goal.completed_at)


class UserSessionModelTest(TestCase):
    """Test UserSession model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.session = UserSession.objects.create(
            user=self.user,
            session_key='test_session_key',
            device_type='web',
            device_name='Chrome Browser',
            ip_address='192.168.1.1'
        )
    
    def test_user_session_creation(self):
        """Test user session creation."""
        self.assertEqual(self.session.user, self.user)
        self.assertEqual(self.session.device_type, 'web')
        self.assertEqual(self.session.device_name, 'Chrome Browser')
        self.assertTrue(self.session.is_active)
    
    def test_is_current_property(self):
        """Test is_current property."""
        # This would need request context to test properly
        pass


class ProfileAPITest(APITestCase):
    """Test profile and settings API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_user_profile(self):
        """Test getting user profile."""
        url = '/api/v1/profile/profile/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('user', response.data)
        self.assertIn('current_level', response.data)
    
    def test_update_profile(self):
        """Test updating user profile."""
        url = '/api/v1/profile/profile/update/'
        data = {
            'first_name': 'Jane',
            'last_name': 'Smith',
            'bio': 'Updated bio',
            'current_level': 'B2'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify the update
        profile = UserProfile.objects.get(user=self.user)
        self.assertEqual(profile.first_name, 'Jane')
        self.assertEqual(profile.last_name, 'Smith')
        self.assertEqual(profile.bio, 'Updated bio')
        self.assertEqual(profile.current_level, 'B2')
    
    def test_get_user_settings(self):
        """Test getting user settings."""
        url = '/api/v1/profile/settings/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('user', response.data)
        self.assertIn('theme', response.data)
    
    def test_update_settings(self):
        """Test updating user settings."""
        url = '/api/v1/profile/settings/update/'
        data = {
            'theme': 'dark',
            'email_notifications': False,
            'daily_reminders': True
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify the update
        settings = UserSettings.objects.get(user=self.user)
        self.assertEqual(settings.theme, 'dark')
        self.assertFalse(settings.email_notifications)
        self.assertTrue(settings.daily_reminders)
    
    def test_change_password(self):
        """Test changing password."""
        url = '/api/v1/profile/settings/password/'
        data = {
            'current_password': 'testpass123',
            'new_password': 'newpass123',
            'confirm_password': 'newpass123'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, profile.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify password was changed
        self.user.refresh_from_db()
        self.assertTrue(self.user.check_password('newpass123'))
    
    def test_change_password_wrong_current(self):
        """Test changing password with wrong current password."""
        url = '/api/v1/profile/settings/password/'
        data = {
            'current_password': 'wrongpass',
            'new_password': 'newpass123',
            'confirm_password': 'newpass123'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_change_password_mismatch(self):
        """Test changing password with mismatched passwords."""
        url = '/api/v1/profile/settings/password/'
        data = {
            'current_password': 'testpass123',
            'new_password': 'newpass123',
            'confirm_password': 'differentpass'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_create_goal(self):
        """Test creating a goal."""
        url = '/api/v1/profile/goals/'
        data = {
            'goal_type': 'level',
            'title': 'Reach C1 Level',
            'target_value': 1,
            'target_date': (timezone.now() + timezone.timedelta(days=60)).date().isoformat()
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['title'], 'Reach C1 Level')
        self.assertEqual(response.data['goal_type'], 'level')
    
    def test_create_goal_invalid_date(self):
        """Test creating a goal with past date."""
        url = '/api/v1/profile/goals/'
        data = {
            'goal_type': 'level',
            'title': 'Invalid Goal',
            'target_value': 1,
            'target_date': (timezone.now() - timezone.timedelta(days=1)).date().isoformat()
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_get_goals(self):
        """Test getting user goals."""
        # Create a goal first
        UserGoal.objects.create(
            user=self.user,
            goal_type='vocabulary',
            title='Learn 100 words',
            target_value=100,
            target_date=timezone.now().date() + timezone.timedelta(days=30)
        )
        
        url = '/api/v1/profile/goals/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Learn 100 words')
    
    def test_complete_goal(self):
        """Test completing a goal."""
        goal = UserGoal.objects.create(
            user=self.user,
            goal_type='level',
            title='Reach B2 Level',
            target_value=1,
            target_date=timezone.now().date() + timezone.timedelta(days=30)
        )
        
        url = f'/api/v1/profile/goals/{goal.id}/complete/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify goal is completed
        goal.refresh_from_db()
        self.assertEqual(goal.status, 'completed')
    
    def test_get_sessions(self):
        """Test getting user sessions."""
        # Create a session first
        UserSession.objects.create(
            user=self.user,
            session_key='test_session_key',
            device_type='web',
            device_name='Test Device',
            ip_address='192.168.1.1'
        )
        
        url = '/api/v1/profile/sessions/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, profile.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['device_name'], 'Test Device')
    
    def test_profile_stats(self):
        """Test getting profile statistics."""
        url = '/api/v1/profile/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_xp', response.data)
        self.assertIn('current_level', response.data)
        self.assertIn('current_coins', response.data)
        self.assertIn('current_streak', response.data)
    
    def test_upload_profile_photo(self):
        """Test uploading profile photo."""
        # Create a test image file
        from django.core.files.uploadedfile import SimpleUploadedFile
        
        with SimpleUploadedFile('test.jpg', content=b'fake image content') as photo:
            url = '/api/v1/profile/profile/photo/upload/'
            response = self.client.post(url, {'photo': photo}, format='multipart')
            
            self.assertEqual(response.status_code, status.HTTP_200_OK)
            self.assertIn('message', response.data)
    
    def test_upload_profile_photo_invalid_type(self):
        """Test uploading invalid file type."""
        from django.core.files.uploadedfile import SimpleUploadedFile
        
        with SimpleUploadedFile('test.txt', content=b'text content') as photo:
            url = '/api/v1/profile/profile/photo/upload/'
            response = self.client.post(url, {'photo': photo}, format='multipart')
            
            self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
            self.assertIn('error', response.data)
    
    def test_remove_profile_photo(self):
        """Test removing profile photo."""
        # First upload a photo
        profile = UserProfile.objects.get(user=self.user)
        from django.core.files.uploadedfile import SimpleUploadedFile
        
        with SimpleUploadedFile('test.jpg', content=b'fake image content') as photo:
            profile.profile_photo.save('test.jpg', photo)
        
        url = '/api/v1/profile/profile/photo/remove/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify photo is removed
        profile.refresh_from_db()
        self.assertFalse(profile.profile_photo)
    
    def test_logout_all_sessions(self):
        """Test logging out all sessions."""
        # Create some sessions first
        UserSession.objects.create(
            user=self.user,
            session_key='session1',
            device_type='web',
            device_name='Device 1'
        )
        UserSession.objects.create(
            user=self.user,
            session_key='session2',
            device_type='mobile',
            device_name='Device 2'
        )
        
        url = '/api/v1/profile/sessions/logout-all/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify all sessions are inactive except current
        active_sessions = UserSession.objects.filter(
            user=self.user,
            is_active=True
        ).count()
        self.assertEqual(active_sessions, 1)  # Only current session should remain active
    
    def test_delete_account(self):
        """Test account deletion."""
        url = '/api/v1/profile/delete-account/'
        response = self.client.post(url, {'password': 'testpass123'})
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify user is deleted
        with self.assertRaises(User.DoesNotExist):
            User.objects.get(email='user@example.com')
