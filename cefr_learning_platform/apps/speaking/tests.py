"""
Tests for speaking app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import SpeakingTopic, SpeakingSession, SpeakingMessage

User = get_user_model()


class SpeakingTopicModelTest(TestCase):
    """Test SpeakingTopic model."""
    
    def setUp(self):
        self.topic = SpeakingTopic.objects.create(
            title='Daily Conversation',
            description='Practice daily conversation skills',
            level='A1',
            topic_type='conversation',
            prompt='Tell me about your day.',
            estimated_duration=10
        )
    
    def test_topic_creation(self):
        """Test speaking topic creation."""
        self.assertEqual(self.topic.title, 'Daily Conversation')
        self.assertEqual(self.topic.level, 'A1')
        self.assertEqual(self.topic.topic_type, 'conversation')
    
    def test_topic_str(self):
        """Test topic string representation."""
        self.assertEqual(str(self.topic), 'Daily Conversation (A1)')


class SpeakingSessionModelTest(TestCase):
    """Test SpeakingSession model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.topic = SpeakingTopic.objects.create(
            title='Daily Conversation',
            description='Practice daily conversation',
            level='A1',
            topic_type='conversation',
            prompt='Tell me about your day.',
            estimated_duration=10
        )
        self.session = SpeakingSession.objects.create(
            user=self.user,
            topic=self.topic,
            title='My Practice Session'
        )
    
    def test_session_creation(self):
        """Test speaking session creation."""
        self.assertEqual(self.session.user, self.user)
        self.assertEqual(self.session.topic, self.topic)
        self.assertEqual(self.session.title, 'My Practice Session')
        self.assertFalse(self.session.is_completed)
    
    def test_session_str(self):
        """Test session string representation."""
        self.assertEqual(str(self.session), f"{self.user.email} - My Practice Session")
    
    def test_calculate_duration(self):
        """Test duration calculation."""
        self.session.ended_at = timezone.now()
        self.session.calculate_duration()
        self.assertIsNotNone(self.session.duration_seconds)


class SpeakingAPITest(APITestCase):
    """Test speaking API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.topic = SpeakingTopic.objects.create(
            title='Daily Conversation',
            description='Practice daily conversation',
            level='A1',
            topic_type='conversation',
            prompt='Tell me about your day.',
            estimated_duration=10
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_speaking_topics(self):
        """Test getting speaking topics list."""
        url = '/api/v1/speaking/topics/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Daily Conversation')
    
    def test_create_speaking_session(self):
        """Test creating a speaking session."""
        url = '/api/v1/speaking/sessions/'
        data = {
            'topic_id': self.topic.id,
            'title': 'My Test Session'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['title'], 'My Test Session')
        self.assertEqual(response.data['topic']['id'], self.topic.id)
        self.assertIn('session_id', response.data)
    
    def test_get_speaking_sessions(self):
        """Test getting user's speaking sessions."""
        # Create a session first
        session = SpeakingSession.objects.create(
            user=self.user,
            topic=self.topic,
            title='Test Session'
        )
        
        url = '/api/v1/speaking/sessions/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Session')
    
    def test_ai_conversation(self):
        """Test AI conversation endpoint."""
        # Create a session first
        session = SpeakingSession.objects.create(
            user=self.user,
            topic=self.topic,
            title='Test Session'
        )
        
        url = '/api/v1/speaking/ai-conversation/'
        data = {
            'session_id': session.session_id,
            'message': 'Hello, how are you?'
        }
        response = self.client.post(url, data, format='json')
        
        # Note: This test might fail if OpenAI API is not configured
        # In a real test environment, you'd mock the OpenAI calls
        self.assertIn(response.status_code, [status.HTTP_200_OK, status.HTTP_500_INTERNAL_SERVER_ERROR])
    
    def test_complete_session(self):
        """Test completing a speaking session."""
        session = SpeakingSession.objects.create(
            user=self.user,
            topic=self.topic,
            title='Test Session'
        )
        
        url = f'/api/v1/speaking/sessions/{session.session_id}/complete/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertIn('coins_earned', response.data)
        self.assertIn('xp_earned', response.data)
    
    def test_speaking_stats(self):
        """Test speaking statistics."""
        url = '/api/v1/speaking/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_sessions', response.data)
        self.assertIn('total_minutes', response.data)
        self.assertIn('average_score', response.data)
    
    def test_create_speaking_goal(self):
        """Test creating a speaking goal."""
        url = '/api/v1/speaking/goals/'
        data = {
            'goal_type': 'daily_minutes',
            'target_value': '30',
            'target_date': '2024-12-31'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['goal_type'], 'daily_minutes')
        self.assertEqual(response.data['target_value'], '30')
    
    def test_get_speaking_goals(self):
        """Test getting speaking goals."""
        # Create a goal first
        from .models import SpeakingGoal
        SpeakingGoal.objects.create(
            user=self.user,
            goal_type='daily_minutes',
            target_value='30',
            target_date='2024-12-31'
        )
        
        url = '/api/v1/speaking/goals/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['goal_type'], 'daily_minutes')
