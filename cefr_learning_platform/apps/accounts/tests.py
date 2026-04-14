"""
Tests for accounts app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()


class UserModelTest(TestCase):
    """Test User model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
    
    def test_user_creation(self):
        """Test user creation."""
        self.assertEqual(self.user.email, 'test@example.com')
        self.assertEqual(self.user.username, 'testuser')
        self.assertTrue(self.user.check_password('testpass123'))
        self.assertEqual(self.user.current_level, 'A1')
        self.assertEqual(self.user.coins, 0)
        self.assertEqual(self.user.xp_points, 0)
    
    def test_user_str(self):
        """Test user string representation."""
        self.assertEqual(str(self.user), 'test@example.com')
    
    def test_full_name_property(self):
        """Test full_name property."""
        self.user.first_name = 'John'
        self.user.last_name = 'Doe'
        self.user.save()
        self.assertEqual(self.user.full_name, 'John Doe')
    
    def test_add_coins(self):
        """Test adding coins."""
        initial_coins = self.user.coins
        self.user.add_coins(50, 'Test reward')
        self.user.refresh_from_db()
        self.assertEqual(self.user.coins, initial_coins + 50)
    
    def test_spend_coins(self):
        """Test spending coins."""
        self.user.add_coins(100, 'Initial coins')
        self.user.refresh_from_db()
        
        success = self.user.spend_coins(50, 'Test purchase')
        self.assertTrue(success)
        self.user.refresh_from_db()
        self.assertEqual(self.user.coins, 50)
        
        # Test insufficient coins
        success = self.user.spend_coins(100, 'Test purchase')
        self.assertFalse(success)
        self.user.refresh_from_db()
        self.assertEqual(self.user.coins, 50)


class UserRegistrationTest(APITestCase):
    """Test user registration."""
    
    def test_user_registration(self):
        """Test successful user registration."""
        url = reverse('accounts:register')
        data = {
            'email': 'newuser@example.com',
            'username': 'newuser',
            'password': 'newpass123',
            'password_confirm': 'newpass123',
            'first_name': 'John',
            'last_name': 'Doe'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertIn('user', response.data)
        
        user = User.objects.get(email='newuser@example.com')
        self.assertEqual(user.username, 'newuser')
        self.assertEqual(user.first_name, 'John')
        self.assertFalse(user.is_verified)
    
    def test_user_registration_password_mismatch(self):
        """Test registration with password mismatch."""
        url = reverse('accounts:register')
        data = {
            'email': 'newuser@example.com',
            'username': 'newuser',
            'password': 'newpass123',
            'password_confirm': 'differentpass',
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
    
    def test_user_registration_duplicate_email(self):
        """Test registration with duplicate email."""
        User.objects.create_user(
            email='existing@example.com',
            username='existing',
            password='testpass123'
        )
        
        url = reverse('accounts:register')
        data = {
            'email': 'existing@example.com',
            'username': 'newuser',
            'password': 'newpass123',
            'password_confirm': 'newpass123',
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class UserLoginTest(APITestCase):
    """Test user login."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
    
    def test_user_login(self):
        """Test successful user login."""
        url = reverse('accounts:login')
        data = {
            'email': 'test@example.com',
            'password': 'testpass123'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertIn('user', response.data)
    
    def test_user_login_invalid_credentials(self):
        """Test login with invalid credentials."""
        url = reverse('accounts:login')
        data = {
            'email': 'test@example.com',
            'password': 'wrongpass'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
    
    def test_user_login_inactive_user(self):
        """Test login with inactive user."""
        self.user.is_active = False
        self.user.save()
        
        url = reverse('accounts:login')
        data = {
            'email': 'test@example.com',
            'password': 'testpass123'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class UserProfileTest(APITestCase):
    """Test user profile endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_current_user(self):
        """Test getting current user profile."""
        url = reverse('accounts:current_user')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], 'test@example.com')
        self.assertEqual(response.data['username'], 'testuser')
    
    def test_update_user_settings(self):
        """Test updating user settings."""
        url = reverse('accounts:user_settings')
        data = {
            'first_name': 'John',
            'last_name': 'Doe',
            'country': 'USA',
            'daily_goal_minutes': 60
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, 'John')
        self.assertEqual(self.user.last_name, 'Doe')
        self.assertEqual(self.user.country, 'USA')
        self.assertEqual(self.user.daily_goal_minutes, 60)
    
    def test_get_user_stats(self):
        """Test getting user statistics."""
        url = reverse('accounts:user_stats')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('current_level', response.data)
        self.assertIn('coins', response.data)
        self.assertIn('xp_points', response.data)


class UserGoalsTest(APITestCase):
    """Test user goals."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_create_user_goal(self):
        """Test creating a user goal."""
        url = reverse('accounts:user_goals_list')
        data = {
            'goal_type': 'level',
            'target_value': 'B2',
            'target_date': '2024-12-31'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['goal_type'], 'level')
        self.assertEqual(response.data['target_value'], 'B2')
    
    def test_get_user_goals(self):
        """Test getting user goals."""
        from apps.accounts.models import UserGoal
        UserGoal.objects.create(
            user=self.user,
            goal_type='level',
            target_value='B2',
            target_date='2024-12-31'
        )
        
        url = reverse('accounts:user_goals_list')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['goal_type'], 'level')
