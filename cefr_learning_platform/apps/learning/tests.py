"""
Tests for analytics and dashboard module.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from datetime import date, timedelta

from .models import (
    UserActivity, UserStats, DailyGoal, UserAchievement, Leaderboard,
    Recommendation, StudySession, LearningPath, UserInsight,
    PlatformAnalytics, Report
)

User = get_user_model()


class UserActivityModelTest(TestCase):
    """Test UserActivity model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.activity = UserActivity.objects.create(
            user=self.user,
            activity_type='vocabulary',
            module='vocabulary',
            action='completed_flashcard_set',
            duration_minutes=15,
            points_earned=10,
            coins_earned=5
        )
    
    def test_activity_creation(self):
        """Test activity creation."""
        self.assertEqual(self.activity.user, self.user)
        self.assertEqual(self.activity.activity_type, 'vocabulary')
        self.assertEqual(self.activity.module, 'vocabulary')
        self.assertEqual(self.activity.duration_minutes, 15)
        self.assertEqual(self.activity.points_earned, 10)
    
    def test_activity_str(self):
        """Test activity string representation."""
        expected = f"{self.user.email} - vocabulary - completed_flashcard_set"
        self.assertEqual(str(self.activity), expected)


class UserStatsModelTest(TestCase):
    """Test UserStats model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.stats = UserStats.objects.create(
            user=self.user,
            current_level='B1',
            level_progress=65.0,
            total_xp=1245,
            current_streak=7,
            vocabulary_score=75.0,
            speaking_score=70.0
        )
    
    def test_stats_creation(self):
        """Test stats creation."""
        self.assertEqual(self.stats.user, self.user)
        self.assertEqual(self.stats.current_level, 'B1')
        self.assertEqual(self.stats.level_progress, 65.0)
        self.assertEqual(self.stats.current_streak, 7)
    
    def test_update_streak(self):
        """Test streak update."""
        today = date.today()
        yesterday = today - timedelta(days=1)
        
        self.stats.last_active_date = yesterday
        self.stats.save()
        
        self.stats.update_streak()
        self.assertEqual(self.stats.current_streak, 8)
        self.assertEqual(self.stats.last_active_date, today)
    
    def test_streak_reset(self):
        """Test streak reset when missed day."""
        today = date.today()
        two_days_ago = today - timedelta(days=2)
        
        self.stats.last_active_date = two_days_ago
        self.stats.save()
        
        self.stats.update_streak()
        self.assertEqual(self.stats.current_streak, 1)
        self.assertEqual(self.stats.last_active_date, today)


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
            date=date.today(),
            target_minutes=30,
            target_vocabulary=10,
            target_sessions=3
        )
    
    def test_goal_creation(self):
        """Test goal creation."""
        self.assertEqual(self.goal.user, self.user)
        self.assertEqual(self.goal.target_minutes, 30)
        self.assertEqual(self.goal.target_vocabulary, 10)
        self.assertEqual(self.goal.target_sessions, 3)
        self.assertFalse(self.goal.is_completed)
    
    def test_update_progress(self):
        """Test goal progress update."""
        self.goal.minutes_completed = 25
        self.goal.vocabulary_completed = 8
        self.goal.sessions_completed = 2
        
        self.goal.update_progress()
        
        # Check progress calculation
        total_targets = 30 + 10 + 3
        total_completed = 25 + 8 + 2
        expected_percentage = (total_completed / total_targets) * 100
        
        self.assertEqual(self.goal.completion_percentage, expected_percentage)
        self.assertFalse(self.goal.is_completed)  # Not fully completed
    
    def test_goal_completion(self):
        """Test goal completion."""
        self.goal.minutes_completed = 30
        self.goal.vocabulary_completed = 10
        self.goal.sessions_completed = 3
        
        self.goal.update_progress()
        
        self.assertTrue(self.goal.is_completed)
        self.assertEqual(self.goal.completion_percentage, 100.0)


class UserAchievementModelTest(TestCase):
    """Test UserAchievement model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.achievement = UserAchievement.objects.create(
            user=self.user,
            badge_name='7-Day Streak',
            badge_icon='🔥',
            description='Maintain a 7-day study streak',
            category='streak',
            points_value=50,
            coins_reward=25,
            target_value=7.0
        )
    
    def test_achievement_creation(self):
        """Test achievement creation."""
        self.assertEqual(self.achievement.user, self.user)
        self.assertEqual(self.achievement.badge_name, '7-Day Streak')
        self.assertEqual(self.achievement.category, 'streak')
        self.assertFalse(self.achievement.is_unlocked)
    
    def test_update_progress(self):
        """Test achievement progress update."""
        self.achievement.update_progress(3.0)
        
        self.assertEqual(self.achievement.progress_value, 3.0)
        self.assertFalse(self.achievement.is_unlocked)
    
    def test_achievement_unlock(self):
        """Test achievement unlock."""
        self.achievement.update_progress(7.0)
        
        self.assertTrue(self.achievement.is_unlocked)
        self.assertEqual(self.achievement.progress_value, 7.0)
        self.assertIsNotNone(self.achievement.earned_at)


class LeaderboardModelTest(TestCase):
    """Test Leaderboard model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.leaderboard = Leaderboard.objects.create(
            user=self.user,
            leaderboard_type='weekly',
            rank=3,
            score=1850,
            xp_points=1245,
            coins_earned=85,
            period_start=date.today() - timedelta(days=date.today().weekday()),
            period_end=date.today() + timedelta(days=6 - date.today().weekday())
        )
    
    def test_leaderboard_creation(self):
        """Test leaderboard creation."""
        self.assertEqual(self.leaderboard.user, self.user)
        self.assertEqual(self.leaderboard.leaderboard_type, 'weekly')
        self.assertEqual(self.leaderboard.rank, 3)
        self.assertEqual(self.leaderboard.score, 1850)


class RecommendationModelTest(TestCase):
    """Test Recommendation model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.recommendation = Recommendation.objects.create(
            user=self.user,
            recommendation_type='lesson',
            title='Practice Present Perfect',
            description='Complete lesson on present perfect tense',
            module='grammar',
            content_id=15,
            priority=5,
            estimated_duration=20,
            coins_reward=15,
            xp_reward=25,
            confidence_score=0.85
        )
    
    def test_recommendation_creation(self):
        """Test recommendation creation."""
        self.assertEqual(self.recommendation.user, self.user)
        self.assertEqual(self.recommendation.recommendation_type, 'lesson')
        self.assertEqual(self.recommendation.title, 'Practice Present Perfect')
        self.assertEqual(self.recommendation.priority, 5)
        self.assertFalse(self.recommendation.is_viewed)


class StudySessionModelTest(TestCase):
    """Test StudySession model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.session = StudySession.objects.create(
            user=self.user,
            module='vocabulary',
            activity_type='flashcards',
            start_time=timezone.now() - timedelta(minutes=25)
        )
    
    def test_session_creation(self):
        """Test session creation."""
        self.assertEqual(self.session.user, self.user)
        self.assertEqual(self.session.module, 'vocabulary')
        self.assertEqual(self.session.activity_type, 'flashcards')
        self.assertIsNone(self.session.end_time)
    
    def test_end_session(self):
        """Test ending session."""
        self.session.end_session()
        
        self.assertIsNotNone(self.session.end_time)
        self.assertGreater(self.session.duration_minutes, 0)


class LearningPathModelTest(TestCase):
    """Test LearningPath model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.path = LearningPath.objects.create(
            user=self.user,
            name='B1 to B2 Journey',
            description='Complete path from B1 to B2 level',
            target_level='B2',
            current_level='B1',
            total_steps=50,
            completed_steps=12
        )
    
    def test_path_creation(self):
        """Test path creation."""
        self.assertEqual(self.path.user, self.user)
        self.assertEqual(self.path.target_level, 'B2')
        self.assertEqual(self.path.current_level, 'B1')
        self.assertEqual(self.path.total_steps, 50)
    
    def test_update_progress(self):
        """Test progress update."""
        self.path.completed_steps = 25
        self.path.update_progress()
        
        self.assertEqual(self.path.progress_percentage, 50.0)
        self.assertFalse(self.path.is_completed)
    
    def test_path_completion(self):
        """Test path completion."""
        self.path.completed_steps = 50
        self.path.update_progress()
        
        self.assertTrue(self.path.is_completed)
        self.assertEqual(self.path.progress_percentage, 100.0)
        self.assertIsNotNone(self.path.completed_at)


class UserInsightModelTest(TestCase):
    """Test UserInsight model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.insight = UserInsight.objects.create(
            user=self.user,
            insight_type='strength',
            title='Strong Vocabulary Skills',
            description='Your vocabulary score is 20% above average',
            confidence_score=0.92,
            is_actionable=True,
            suggested_actions=['Try advanced vocabulary exercises', 'Teach vocabulary to others']
        )
    
    def test_insight_creation(self):
        """Test insight creation."""
        self.assertEqual(self.insight.user, self.user)
        self.assertEqual(self.insight.insight_type, 'strength')
        self.assertEqual(self.insight.confidence_score, 0.92)
        self.assertTrue(self.insight.is_actionable)
        self.assertFalse(self.insight.is_read)


class PlatformAnalyticsModelTest(TestCase):
    """Test PlatformAnalytics model."""
    
    def setUp(self):
        self.analytics = PlatformAnalytics.objects.create(
            metric_type='daily_active_users',
            value=1250,
            date=date.today(),
            module='vocabulary'
        )
    
    def test_analytics_creation(self):
        """Test analytics creation."""
        self.assertEqual(self.analytics.metric_type, 'daily_active_users')
        self.assertEqual(self.analytics.value, 1250)
        self.assertEqual(self.analytics.module, 'vocabulary')


class ReportModelTest(TestCase):
    """Test Report model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.report = Report.objects.create(
            user=self.user,
            report_type='progress',
            title='Monthly Progress Report',
            content='Your progress this month...',
            period_start=date.today() - timedelta(days=30),
            period_end=date.today()
        )
    
    def test_report_creation(self):
        """Test report creation."""
        self.assertEqual(self.report.user, self.user)
        self.assertEqual(self.report.report_type, 'progress')
        self.assertEqual(self.report.title, 'Monthly Progress Report')
        self.assertFalse(self.report.is_generated)


class AnalyticsAPITest(APITestCase):
    """Test analytics API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        # Create user stats
        self.stats = UserStats.objects.create(
            user=self.user,
            current_level='B1',
            level_progress=65.0,
            total_xp=1245,
            current_streak=7
        )
        
        # Create daily goal
        self.daily_goal = DailyGoal.objects.create(
            user=self.user,
            date=date.today(),
            target_minutes=30,
            minutes_completed=18
        )
        self.daily_goal.update_progress()
    
    def test_dashboard_stats(self):
        """Test dashboard statistics."""
        url = '/api/v1/analytics/dashboard/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('current_level', response.data)
        self.assertIn('total_xp', response.data)
        self.assertIn('current_streak', response.data)
        self.assertIn('today_progress', response.data)
        self.assertIn('weekly_activity', response.data)
        self.assertIn('skills_radar', response.data)
    
    def test_weekly_activity(self):
        """Test weekly activity data."""
        # Create some activities
        for i in range(7):
            UserActivity.objects.create(
                user=self.user,
                activity_type='vocabulary',
                module='vocabulary',
                action='practice',
                duration_minutes=15 + i,
                points_earned=10 + i,
                created_at=timezone.now() - timedelta(days=i)
            )
        
        url = '/api/v1/analytics/weekly-activity/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('days', response.data)
        self.assertIn('minutes', response.data)
        self.assertIn('sessions', response.data)
        self.assertIn('points', response.data)
        self.assertEqual(len(response.data['days']), 7)
    
    def test_skills_radar(self):
        """Test skills radar data."""
        url = '/api/v1/analytics/skills-radar/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('labels', response.data)
        self.assertIn('values', response.data)
        self.assertIn('max_value', response.data)
        self.assertEqual(len(response.data['labels']), 6)
        self.assertEqual(len(response.data['values']), 6)
    
    def test_progress_charts(self):
        """Test progress charts data."""
        # Create some activities for chart data
        for i in range(10):
            UserActivity.objects.create(
                user=self.user,
                activity_type='vocabulary',
                module='vocabulary',
                action='practice',
                duration_minutes=15,
                points_earned=10,
                created_at=timezone.now() - timedelta(days=i)
            )
        
        url = '/api/v1/analytics/progress-charts/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('dates', response.data)
        self.assertIn('xp_progress', response.data)
        self.assertIn('skill_scores', response.data)
        self.assertIn('study_time', response.data)
    
    def test_recommendations(self):
        """Test recommendations."""
        # Create some recommendations
        Recommendation.objects.create(
            user=self.user,
            recommendation_type='lesson',
            title='Practice Vocabulary',
            description='Complete vocabulary exercises',
            module='vocabulary',
            priority=5,
            estimated_duration=15,
            coins_reward=10
        )
        
        Recommendation.objects.create(
            user=self.user,
            recommendation_type='exercise',
            title='Speaking Practice',
            description='Practice speaking with AI',
            module='speaking',
            priority=3,
            estimated_duration=20,
            coins_reward=15
        )
        
        url = '/api/v1/analytics/recommendations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        self.assertGreater(len(response.data), 0)
        
        # Check structure of recommendation cards
        if response.data:
            rec = response.data[0]
            self.assertIn('id', rec)
            self.assertIn('title', rec)
            self.assertIn('type', rec)
            self.assertIn('duration', rec)
            self.assertIn('coins', rec)
    
    def test_achievements(self):
        """Test achievements."""
        # Create some achievements
        UserAchievement.objects.create(
            user=self.user,
            badge_name='First Steps',
            badge_icon='👟',
            description='Complete your first lesson',
            category='milestone',
            is_unlocked=True,
            earned_at=timezone.now() - timedelta(days=1)
        )
        
        UserAchievement.objects.create(
            user=self.user,
            badge_name='Week Warrior',
            badge_icon='⚔️',
            description='Study for 7 days in a row',
            category='streak',
            is_unlocked=True,
            earned_at=timezone.now() - timedelta(days=3)
        )
        
        url = '/api/v1/analytics/achievements/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        self.assertGreater(len(response.data), 0)
        
        # Check structure of achievement cards
        if response.data:
            achievement = response.data[0]
            self.assertIn('badge_name', achievement)
            self.assertIn('badge_icon', achievement)
            self.assertIn('description', achievement)
            self.assertIn('earned_at', achievement)
            self.assertIn('is_new', achievement)
    
    def test_leaderboard(self):
        """Test leaderboard."""
        # Create some leaderboard entries
        week_start = date.today() - timedelta(days=date.today().weekday())
        
        # Create other users
        user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        user3 = User.objects.create_user(
            email='user3@example.com',
            username='user3',
            password='testpass123'
        )
        
        # Create leaderboard entries
        Leaderboard.objects.create(
            user=user2,
            leaderboard_type='weekly',
            rank=1,
            score=2100,
            xp_points=1500,
            period_start=week_start
        )
        
        Leaderboard.objects.create(
            user=self.user,
            leaderboard_type='weekly',
            rank=2,
            score=1850,
            xp_points=1245,
            period_start=week_start
        )
        
        Leaderboard.objects.create(
            user=user3,
            leaderboard_type='weekly',
            rank=3,
            score=1700,
            xp_points=1100,
            period_start=week_start
        )
        
        url = '/api/v1/analytics/leaderboard/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        self.assertGreater(len(response.data), 0)
        
        # Check structure of leaderboard cards
        if response.data:
            entry = response.data[0]
            self.assertIn('rank', entry)
            self.assertIn('user_email', entry)
            self.assertIn('score', entry)
            self.assertIn('xp_points', entry)
            self.assertIn('is_current_user', entry)
    
    def test_study_streak(self):
        """Test study streak."""
        url = '/api/v1/analytics/study-streak/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('current_streak', response.data)
        self.assertIn('longest_streak', response.data)
        self.assertIn('streak_dates', response.data)
        self.assertIn('today_completed', response.data)
        self.assertIn('next_milestone', response.data)
        
        self.assertEqual(response.data['current_streak'], 7)
    
    def test_goal_progress(self):
        """Test goal progress."""
        url = '/api/v1/analytics/goal-progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('daily_goal', response.data)
        self.assertIn('daily_completed', response.data)
        self.assertIn('daily_percentage', response.data)
        self.assertIn('weekly_goal', response.data)
        self.assertIn('weekly_completed', response.data)
        self.assertIn('weekly_percentage', response.data)
        self.assertIn('monthly_goal', response.data)
        self.assertIn('monthly_completed', response.data)
        self.assertIn('monthly_percentage', response.data)
    
    def test_learning_insights(self):
        """Test learning insights."""
        # Create some insights
        UserInsight.objects.create(
            user=self.user,
            insight_type='strength',
            title='Strong Vocabulary Skills',
            description='Your vocabulary is excellent',
            confidence_score=0.9,
            is_actionable=True
        )
        
        UserInsight.objects.create(
            user=self.user,
            insight_type='weakness',
            title='Grammar Needs Work',
            description='Focus on grammar exercises',
            confidence_score=0.8,
            is_actionable=True
        )
        
        url = '/api/v1/analytics/insights/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        
        # Check structure of insight cards
        if response.data:
            insight = response.data[0]
            self.assertIn('title', insight)
            self.assertIn('description', insight)
            self.assertIn('type', insight)
            self.assertIn('confidence', insight)
            self.assertIn('actionable', insight)
    
    def test_performance_trends(self):
        """Test performance trends."""
        # Create activities for trend analysis
        for i in range(12):
            UserActivity.objects.create(
                user=self.user,
                activity_type='vocabulary',
                module='vocabulary',
                action='practice',
                points_earned=10 + i,
                created_at=timezone.now() - timedelta(weeks=i+1)
            )
        
        url = '/api/v1/analytics/performance-trends/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('period', response.data)
        self.assertIn('xp_trend', response.data)
        self.assertIn('skill_trends', response.data)
        self.assertIn('activity_trend', response.data)
        self.assertIn('improvement_rate', response.data)
    
    def test_comparison_data(self):
        """Test comparison data."""
        # Create other users at same level
        user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        
        UserStats.objects.create(
            user=user2,
            current_level='B1',
            vocabulary_score=70.0,
            speaking_score=65.0
        )
        
        url = '/api/v1/analytics/comparison-data/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('user_rank', response.data)
        self.assertIn('total_users', response.data)
        self.assertIn('percentile', response.data)
        self.assertIn('above_average_skills', response.data)
        self.assertIn('below_average_skills', response.data)
    
    def test_motivational_messages(self):
        """Test motivational messages."""
        url = '/api/v1/analytics/motivational-messages/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        
        # Check structure of messages
        if response.data:
            message = response.data[0]
            self.assertIn('message', message)
            self.assertIn('type', message)
            self.assertIn('priority', message)
            self.assertIn('expires_at', message)
    
    def test_quick_actions(self):
        """Test quick actions."""
        url = '/api/v1/analytics/quick-actions/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        
        # Check structure of actions
        if response.data:
            action = response.data[0]
            self.assertIn('action', action)
            self.assertIn('title', action)
            self.assertIn('description', action)
            self.assertIn('icon', action)
            self.assertIn('url', action)
            self.assertIn('estimated_time', action)
    
    def test_notifications(self):
        """Test notifications."""
        # Create some insights as notifications
        UserInsight.objects.create(
            user=self.user,
            insight_type='achievement',
            title='New Badge Earned!',
            description='You earned a new badge',
            confidence_score=1.0
        )
        
        url = '/api/v1/analytics/notifications/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        
        # Check structure of notifications
        if response.data:
            notification = response.data[0]
            self.assertIn('id', notification)
            self.assertIn('type', notification)
            self.assertIn('title', notification)
            self.assertIn('message', notification)
            self.assertIn('is_read', notification)
            self.assertIn('priority', notification)
    
    def test_search_suggestions(self):
        """Test search suggestions."""
        url = '/api/v1/analytics/search-suggestions/?query=vocab'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        
        # Check structure of suggestions
        if response.data:
            suggestion = response.data[0]
            self.assertIn('type', suggestion)
            self.assertIn('title', suggestion)
            self.assertIn('description', suggestion)
            self.assertIn('url', suggestion)
            self.assertIn('icon', suggestion)
    
    def test_filter_options(self):
        """Test filter options."""
        url = '/api/v1/analytics/filter-options/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('date_range', response.data)
        self.assertIn('modules', response.data)
        self.assertIn('activity_types', response.data)
        self.assertIn('skill_levels', response.data)
    
    def test_user_preferences(self):
        """Test user preferences."""
        url = '/api/v1/analytics/preferences/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('dashboard_layout', response.data)
        self.assertIn('notification_settings', response.data)
        self.assertIn('privacy_settings', response.data)
        self.assertIn('learning_preferences', response.data)
        self.assertIn('display_settings', response.data)
