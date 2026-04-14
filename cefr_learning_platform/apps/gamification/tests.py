"""
Tests for gamification app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    UserStats, Badge, UserBadge, DailyGoal, CoinTransaction,
    XPTransaction, Leaderboard, Reward
)

User = get_user_model()


class UserStatsModelTest(TestCase):
    """Test UserStats model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.stats = UserStats.objects.create(user=self.user)
    
    def test_user_stats_creation(self):
        """Test user stats creation."""
        self.assertEqual(self.stats.user, self.user)
        self.assertEqual(self.stats.total_xp, 0)
        self.assertEqual(self.stats.current_level, 1)
        self.assertEqual(self.stats.current_coins, 0)
        self.assertEqual(self.stats.current_streak, 0)
    
    def test_add_xp(self):
        """Test adding XP."""
        initial_xp = self.stats.total_xp
        self.stats.add_xp(50, "Test lesson")
        
        self.assertEqual(self.stats.total_xp, initial_xp + 50)
        self.assertEqual(XPTransaction.objects.count(), 1)
        
        transaction = XPTransaction.objects.first()
        self.assertEqual(transaction.user, self.user)
        self.assertEqual(transaction.amount, 50)
        self.assertEqual(transaction.reason, "Test lesson")
    
    def test_add_coins(self):
        """Test adding coins."""
        initial_coins = self.stats.current_coins
        self.stats.add_coins(25, "Test achievement")
        
        self.assertEqual(self.stats.current_coins, initial_coins + 25)
        self.assertEqual(CoinTransaction.objects.count(), 1)
        
        transaction = CoinTransaction.objects.first()
        self.assertEqual(transaction.user, self.user)
        self.assertEqual(transaction.amount, 25)
        self.assertEqual(transaction.transaction_type, 'earn')
    
    def test_spend_coins(self):
        """Test spending coins."""
        self.stats.add_coins(100, "Initial coins")
        
        # Successful spend
        result = self.stats.spend_coins(50, "Test purchase")
        self.assertTrue(result)
        self.assertEqual(self.stats.current_coins, 50)
        
        # Insufficient coins
        result = self.stats.spend_coins(100, "Expensive purchase")
        self.assertFalse(result)
        self.assertEqual(self.stats.current_coins, 50)
    
    def test_update_streak(self):
        """Test streak update."""
        today = timezone.now().date()
        yesterday = today - timezone.timedelta(days=1)
        
        # Set last activity to yesterday
        self.stats.last_activity_date = yesterday
        self.stats.save()
        
        # Update streak (should continue)
        self.stats.update_streak()
        self.assertEqual(self.stats.current_streak, 1)
        self.assertEqual(self.stats.total_active_days, 2)
        
        # Update again (should continue)
        self.stats.update_streak()
        self.assertEqual(self.stats.current_streak, 2)
        self.assertEqual(self.stats.total_active_days, 3)
    
    def test_check_level_up(self):
        """Test level up logic."""
        # Add enough XP for level up
        self.stats.add_xp(150, "Big achievement")
        
        # Should level up to 2
        self.assertEqual(self.stats.current_level, 2)
        self.assertLess(self.stats.total_xp, self.stats.xp_to_next_level)


class BadgeModelTest(TestCase):
    """Test Badge model."""
    
    def setUp(self):
        self.badge = Badge.objects.create(
            name='First Lesson',
            code='first_lesson',
            description='Complete your first lesson',
            category='learning',
            rarity='common',
            icon='🎯',
            requirement_type='lessons',
            requirement_value=1,
            coin_reward=10,
            xp_reward=50
        )
    
    def test_badge_creation(self):
        """Test badge creation."""
        self.assertEqual(self.badge.name, 'First Lesson')
        self.assertEqual(self.badge.code, 'first_lesson')
        self.assertEqual(self.badge.category, 'learning')
        self.assertEqual(self.badge.rarity, 'common')
        self.assertEqual(self.badge.requirement_type, 'lessons')
        self.assertEqual(self.badge.requirement_value, 1)
    
    def test_badge_str(self):
        """Test badge string representation."""
        self.assertEqual(str(self.badge), f"🎯 {self.badge.name}")


class UserBadgeModelTest(TestCase):
    """Test UserBadge model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.badge = Badge.objects.create(
            name='Test Badge',
            code='test_badge',
            description='A test badge',
            category='learning',
            icon='🏆',
            requirement_type='lessons',
            requirement_value=1
        )
        self.user_badge = UserBadge.objects.create(
            user=self.user,
            badge=self.badge
        )
    
    def test_user_badge_creation(self):
        """Test user badge creation."""
        self.assertEqual(self.user_badge.user, self.user)
        self.assertEqual(self.user_badge.badge, self.badge)
        self.assertFalse(self.user_badge.is_showcased)
    
    def test_user_badge_str(self):
        """Test user badge string representation."""
        self.assertEqual(str(self.user_badge), f"{self.user.email} - {self.badge.name}")


class DailyGoalModelTest(TestCase):
    """Test DailyGoal model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.goal = DailyGoal.objects.create(
            user=self.user,
            date=timezone.now().date()
        )
    
    def test_daily_goal_creation(self):
        """Test daily goal creation."""
        self.assertEqual(self.goal.user, self.user)
        self.assertEqual(self.goal.study_minutes_goal, 30)
        self.assertEqual(self.goal.new_words_goal, 10)
        self.assertFalse(self.goal.is_completed)
    
    def test_update_progress(self):
        """Test updating goal progress."""
        self.goal.update_progress('study_minutes', 30)
        self.assertEqual(self.goal.study_minutes_achieved, 30)
        
        self.goal.update_progress('new_words', 10)
        self.assertEqual(self.goal.new_words_achieved, 10)
        
        self.goal.update_progress('tests', 1)
        self.assertEqual(self.goal.tests_achieved, 1)
        
        self.goal.update_progress('lessons', 2)
        self.assertEqual(self.goal.lessons_achieved, 2)
        
        # Should be completed now
        self.assertTrue(self.goal.is_completed)
    
    def test_check_completion(self):
        """Test completion checking."""
        # Not completed yet
        self.assertFalse(self.goal.is_completed)
        
        # Complete all goals
        self.goal.study_minutes_achieved = 30
        self.goal.new_words_achieved = 10
        self.goal.tests_achieved = 1
        self.goal.lessons_achieved = 2
        self.goal.check_completion()
        
        self.assertTrue(self.goal.is_completed)
        self.assertTrue(self.goal.completion_reward_given)


class RewardModelTest(TestCase):
    """Test Reward model."""
    
    def setUp(self):
        self.reward = Reward.objects.create(
            name='Premium Theme',
            description='Unlock a premium profile theme',
            reward_type='customization',
            coin_cost=100,
            unlocks={'profile_theme': 'premium'}
        )
    
    def test_reward_creation(self):
        """Test reward creation."""
        self.assertEqual(self.reward.name, 'Premium Theme')
        self.assertEqual(self.reward.reward_type, 'customization')
        self.assertEqual(self.reward.coin_cost, 100)
        self.assertEqual(self.reward.unlocks, {'profile_theme': 'premium'})
    
    def test_reward_str(self):
        """Test reward string representation."""
        self.assertEqual(str(self.reward), f"{self.reward.name} ({self.reward.coin_cost} coins)")


class GamificationAPITest(APITestCase):
    """Test gamification API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_user_stats(self):
        """Test getting user stats."""
        url = '/api/v1/gamification/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_xp', response.data)
        self.assertIn('current_level', response.data)
        self.assertIn('current_coins', response.data)
    
    def test_get_badges(self):
        """Test getting badges list."""
        # Create a badge
        Badge.objects.create(
            name='Test Badge',
            code='test_badge',
            description='Test description',
            category='learning',
            icon='🏆',
            requirement_type='lessons',
            requirement_value=1
        )
        
        url = '/api/v1/gamification/badges/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Test Badge')
    
    def test_get_daily_goals(self):
        """Test getting daily goals."""
        url = '/api/v1/gamification/goals/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('study_minutes_goal', response.data)
        self.assertIn('new_words_goal', response.data)
    
    def test_update_daily_goals(self):
        """Test updating daily goals progress."""
        url = '/api/v1/gamification/goals/update/'
        data = {
            'goal_type': 'study_minutes',
            'amount': 30
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
    
    def test_get_coin_transactions(self):
        """Test getting coin transactions."""
        # Create some transactions
        stats, created = UserStats.objects.get_or_create(user=self.user)
        stats.add_coins(50, "Test earning")
        stats.spend_coins(20, "Test spending")
        
        url = '/api/v1/gamification/transactions/coins/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)
    
    def test_get_leaderboard(self):
        """Test getting leaderboard."""
        url = '/api/v1/gamification/leaderboards/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
    
    def test_get_rewards(self):
        """Test getting rewards list."""
        # Create a reward
        Reward.objects.create(
            name='Test Reward',
            description='A test reward',
            reward_type='customization',
            coin_cost=50
        )
        
        url = '/api/v1/gamification/rewards/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Test Reward')
    
    def test_purchase_reward(self):
        """Test purchasing a reward."""
        # Create reward and give user coins
        reward = Reward.objects.create(
            name='Test Reward',
            description='A test reward',
            reward_type='customization',
            coin_cost=50
        )
        
        stats, created = UserStats.objects.get_or_create(user=self.user)
        stats.add_coins(100, "Initial coins")
        
        url = '/api/v1/gamification/rewards/purchase/'
        data = {'reward_id': reward.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertIn('purchase', response.data)
    
    def test_insufficient_coins(self):
        """Test purchasing reward with insufficient coins."""
        reward = Reward.objects.create(
            name='Expensive Reward',
            description='An expensive reward',
            reward_type='customization',
            coin_cost=200
        )
        
        url = '/api/v1/gamification/rewards/purchase/'
        data = {'reward_id': reward.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_gamification_stats(self):
        """Test comprehensive gamification statistics."""
        # Create some activity
        stats, created = UserStats.objects.get_or_create(user=self.user)
        stats.add_xp(100, "Test activity")
        stats.add_coins(50, "Test achievement")
        
        url = '/api/v1/gamification/stats/comprehensive/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_xp', response.data)
        self.assertIn('current_coins', response.data)
        self.assertIn('badges_earned', response.data)
        self.assertIn('coins_earned_today', response.data)
    
    def test_transfer_coins(self):
        """Test coin transfer."""
        # Create another user
        other_user = User.objects.create_user(
            email='other@example.com',
            username='other',
            password='testpass123'
        )
        
        # Give user coins
        stats, created = UserStats.objects.get_or_create(user=self.user)
        stats.add_coins(100, "Initial coins")
        
        url = '/api/v1/gamification/transactions/transfer/'
        data = {
            'recipient_email': 'other@example.com',
            'amount': 25,
            'message': 'Gift for you!'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
    
    def test_transfer_insufficient_coins(self):
        """Test coin transfer with insufficient coins."""
        url = '/api/v1/gamification/transactions/transfer/'
        data = {
            'recipient_email': 'other@example.com',
            'amount': 1000,
            'message': 'Too much!'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
