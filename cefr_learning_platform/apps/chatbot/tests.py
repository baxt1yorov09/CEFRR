"""
Tests for AI chatbot and conversation practice.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Conversation, ChatMessage, GrammarCorrection, VocabularyLearned,
    ChatAchievement, UserChatStats, VoiceRecording, ConversationTopic,
    SituationRoleplay
)

User = get_user_model()


class ConversationModelTest(TestCase):
    """Test Conversation model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            mode='free',
            title='Test Conversation'
        )
    
    def test_conversation_creation(self):
        """Test conversation creation."""
        self.assertEqual(self.conversation.user, self.user)
        self.assertEqual(self.conversation.personality, 'alex')
        self.assertEqual(self.conversation.mode, 'free')
        self.assertEqual(self.conversation.status, 'active')
    
    def test_end_conversation(self):
        """Test ending conversation."""
        self.conversation.end_conversation()
        self.assertEqual(self.conversation.status, 'ended')
        self.assertIsNotNone(self.conversation.ended_at)
    
    def test_get_duration_minutes(self):
        """Test getting conversation duration."""
        # Test active conversation
        duration = self.conversation.get_duration_minutes()
        self.assertIsInstance(duration, int)
        self.assertGreaterEqual(duration, 0)
        
        # Test ended conversation
        self.conversation.end_conversation()
        duration = self.conversation.get_duration_minutes()
        self.assertIsInstance(duration, int)
        self.assertGreaterEqual(duration, 0)


class ChatMessageModelTest(TestCase):
    """Test ChatMessage model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        self.message = ChatMessage.objects.create(
            conversation=self.conversation,
            text='Hello, how are you?',
            is_user=True
        )
    
    def test_message_creation(self):
        """Test message creation."""
        self.assertEqual(self.message.conversation, self.conversation)
        self.assertEqual(self.message.text, 'Hello, how are you?')
        self.assertTrue(self.message.is_user)
        self.assertEqual(self.message.message_type, 'text')
    
    def test_corrections_count(self):
        """Test getting corrections count."""
        count = self.message.grammar_corrections.count()
        self.assertEqual(count, 0)
        
        # Add a correction
        GrammarCorrection.objects.create(
            message=self.message,
            error_type='grammar',
            severity='moderate',
            original_text='dont',
            corrected_text="don't",
            explanation='Use apostrophe in contractions',
            start_position=0,
            end_position=4
        )
        
        count = self.message.grammar_corrections.count()
        self.assertEqual(count, 1)


class GrammarCorrectionModelTest(TestCase):
    """Test GrammarCorrection model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        self.message = ChatMessage.objects.create(
            conversation=self.conversation,
            text='I dont know',
            is_user=True
        )
        self.correction = GrammarCorrection.objects.create(
            message=self.message,
            error_type='grammar',
            severity='moderate',
            original_text='dont',
            corrected_text="don't",
            explanation='Use apostrophe in contractions',
            start_position=2,
            end_position=6
        )
    
    def test_correction_creation(self):
        """Test correction creation."""
        self.assertEqual(self.correction.message, self.message)
        self.assertEqual(self.correction.error_type, 'grammar')
        self.assertEqual(self.correction.severity, 'moderate')
        self.assertEqual(self.correction.original_text, 'dont')
        self.assertEqual(self.correction.corrected_text, "don't")
    
    def test_mark_learned(self):
        """Test marking correction as learned."""
        self.assertFalse(self.correction.is_learned)
        
        self.correction.mark_learned()
        self.assertTrue(self.correction.is_learned)
        self.assertIsNotNone(self.correction.last_reviewed)


class VocabularyLearnedModelTest(TestCase):
    """Test VocabularyLearned model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        self.vocabulary = VocabularyLearned.objects.create(
            user=self.user,
            conversation=self.conversation,
            word='particular',
            definition='Specific or special',
            example_sentence='This is a particular case',
            difficulty='intermediate'
        )
    
    def test_vocabulary_creation(self):
        """Test vocabulary creation."""
        self.assertEqual(self.vocabulary.user, self.user)
        self.assertEqual(self.vocabulary.word, 'particular')
        self.assertEqual(self.vocabulary.difficulty, 'intermediate')
        self.assertEqual(self.vocabulary.mastery_score, 0.0)
    
    def test_increment_mastery(self):
        """Test incrementing mastery score."""
        initial_score = self.vocabulary.mastery_score
        initial_count = self.vocabulary.review_count
        
        self.vocabulary.increment_mastery(0.1)
        
        self.vocabulary.refresh_from_db()
        self.assertEqual(self.vocabulary.mastery_score, initial_score + 0.1)
        self.assertEqual(self.vocabulary.review_count, initial_count + 1)
        self.assertIsNotNone(self.vocabulary.last_reviewed)


class ChatbotAPITest(APITestCase):
    """Test chatbot API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_create_conversation(self):
        """Test creating conversation."""
        url = '/api/v1/chatbot/conversations/'
        data = {
            'personality': 'alex',
            'mode': 'free',
            'title': 'Test Conversation'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['personality'], 'alex')
        self.assertEqual(response.data['mode'], 'free')
        self.assertEqual(response.data['title'], 'Test Conversation')
    
    def test_get_conversations(self):
        """Test getting user conversations."""
        # Create a conversation first
        Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        
        url = '/api/v1/chatbot/conversations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['personality'], 'alex')
    
    def test_send_message(self):
        """Test sending chat message."""
        # Create a conversation first
        conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        
        url = f'/api/v1/chatbot/conversations/{conversation.id}/messages/'
        data = {
            'message': 'Hello, how are you?',
            'message_type': 'text'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['text'], 'Hello, how are you?')
        self.assertTrue(response.data['is_user'])
    
    def test_conversation_filters(self):
        """Test conversation filtering."""
        # Create conversations with different personalities
        Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Alex Conversation'
        )
        Conversation.objects.create(
            user=self.user,
            personality='emma',
            title='Emma Conversation'
        )
        
        # Filter by personality
        url = '/api/v1/chatbot/conversations/?personality=alex'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['personality'], 'alex')
    
    def test_chat_stats(self):
        """Test getting chat statistics."""
        url = '/api/v1/chatbot/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('today_messages', response.data)
        self.assertIn('current_streak', response.data)
        self.assertIn('total_achievements', response.data)
    
    def test_get_topics(self):
        """Test getting conversation topics."""
        # Create a topic first
        ConversationTopic.objects.create(
            name='Technology',
            category='technology',
            description='Discuss technology topics',
            min_level='B1',
            max_level='C2'
        )
        
        url = '/api/v1/chatbot/topics/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Technology')
    
    def test_get_situations(self):
        """Test getting situation roleplays."""
        # Create a situation first
        SituationRoleplay.objects.create(
            name='Restaurant Order',
            scenario_type='restaurant',
            description='Practice ordering food',
            difficulty='intermediate'
        )
        
        url = '/api/v1/chatbot/situations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Restaurant Order')
    
    def test_user_achievements(self):
        """Test getting user achievements."""
        # Create an achievement first
        ChatAchievement.objects.create(
            user=self.user,
            name='First Message',
            description='Send your first message',
            achievement_type='messages',
            icon='message',
            current_value=1,
            target_value=1,
            is_unlocked=True
        )
        
        url = '/api/v1/chatbot/achievements/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'First Message')
    
    def test_review_correction(self):
        """Test reviewing grammar correction."""
        # Create conversation and message
        conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        message = ChatMessage.objects.create(
            conversation=conversation,
            text='I dont know',
            is_user=True
        )
        
        # Create correction
        correction = GrammarCorrection.objects.create(
            message=message,
            error_type='grammar',
            severity='moderate',
            original_text='dont',
            corrected_text="don't",
            explanation='Use apostrophe',
            start_position=2,
            end_position=6
        )
        
        url = f'/api/v1/chatbot/corrections/{correction.id}/review/'
        data = {'is_correct': True}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_learned'])
    
    def test_review_vocabulary(self):
        """Test reviewing vocabulary."""
        # Create conversation and vocabulary
        conversation = Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Test Conversation'
        )
        vocabulary = VocabularyLearned.objects.create(
            user=self.user,
            conversation=conversation,
            word='particular',
            definition='Specific',
            difficulty='intermediate'
        )
        
        url = f'/api/v1/chatbot/vocabulary/{vocabulary.id}/review/'
        data = {
            'mastery_score': 0.8,
            'is_learned': False
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['mastery_score'], 0.8)
    
    def test_conversation_history(self):
        """Test getting conversation history."""
        # Create conversations
        Conversation.objects.create(
            user=self.user,
            personality='alex',
            title='Conversation 1'
        )
        Conversation.objects.create(
            user=self.user,
            personality='emma',
            title='Conversation 2'
        )
        
        url = '/api/v1/chatbot/history/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['conversations']), 2)
        self.assertIn('total_count', response.data)
        self.assertIn('page', response.data)
    
    def test_topic_suggestions(self):
        """Test getting topic suggestions."""
        # Create topics
        ConversationTopic.objects.create(
            name='Technology',
            category='technology',
            description='Tech topics',
            min_level='B1',
            max_level='C2',
            usage_count=10
        )
        
        url = '/api/v1/chatbot/suggestions/topics/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('topics', response.data)
        self.assertTrue(response.data['personalized'])
    
    def test_situation_suggestions(self):
        """Test getting situation suggestions."""
        # Create situations
        SituationRoleplay.objects.create(
            name='Restaurant',
            scenario_type='restaurant',
            description='Ordering food',
            difficulty='intermediate',
            usage_count=5
        )
        
        url = '/api/v1/chatbot/suggestions/situations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('situations', response.data)
        self.assertIn('difficulty_level', response.data)


class ConversationTopicModelTest(TestCase):
    """Test ConversationTopic model."""
    
    def setUp(self):
        self.topic = ConversationTopic.objects.create(
            name='Technology',
            category='technology',
            description='Discuss technology topics',
            min_level='B1',
            max_level='C2'
        )
    
    def test_topic_creation(self):
        """Test topic creation."""
        self.assertEqual(self.topic.name, 'Technology')
        self.assertEqual(self.topic.category, 'technology')
        self.assertEqual(self.topic.min_level, 'B1')
        self.assertEqual(self.topic.max_level, 'C2')
        self.assertTrue(self.topic.is_active)
    
    def test_increment_usage(self):
        """Test incrementing usage count."""
        initial_count = self.topic.usage_count
        self.topic.increment_usage()
        
        self.topic.refresh_from_db()
        self.assertEqual(self.topic.usage_count, initial_count + 1)


class SituationRoleplayModelTest(TestCase):
    """Test SituationRoleplay model."""
    
    def setUp(self):
        self.roleplay = SituationRoleplay.objects.create(
            name='Restaurant Order',
            scenario_type='restaurant',
            description='Practice ordering food',
            difficulty='intermediate',
            user_role='Customer',
            ai_role='Waiter',
            context='At a restaurant'
        )
    
    def test_roleplay_creation(self):
        """Test roleplay creation."""
        self.assertEqual(self.roleplay.name, 'Restaurant Order')
        self.assertEqual(self.roleplay.scenario_type, 'restaurant')
        self.assertEqual(self.roleplay.difficulty, 'intermediate')
        self.assertTrue(self.roleplay.is_active)
    
    def test_increment_usage(self):
        """Test incrementing usage."""
        initial_count = self.roleplay.usage_count
        initial_rate = self.roleplay.completion_rate
        
        self.roleplay.increment_usage(completed=True)
        
        self.roleplay.refresh_from_db()
        self.assertEqual(self.roleplay.usage_count, initial_count + 1)
        self.assertGreater(self.roleplay.completion_rate, initial_rate)


class ChatAchievementModelTest(TestCase):
    """Test ChatAchievement model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.achievement = ChatAchievement.objects.create(
            user=self.user,
            name='First Message',
            description='Send your first message',
            achievement_type='messages',
            icon='message',
            current_value=0,
            target_value=1
        )
    
    def test_achievement_creation(self):
        """Test achievement creation."""
        self.assertEqual(self.achievement.user, self.user)
        self.assertEqual(self.achievement.name, 'First Message')
        self.assertEqual(self.achievement.achievement_type, 'messages')
        self.assertFalse(self.achievement.is_unlocked)
    
    def test_update_progress(self):
        """Test updating achievement progress."""
        self.assertEqual(self.achievement.current_value, 0)
        self.assertFalse(self.achievement.is_unlocked)
        
        self.achievement.update_progress(1)
        
        self.achievement.refresh_from_db()
        self.assertEqual(self.achievement.current_value, 1)
        self.assertTrue(self.achievement.is_unlocked)
        self.assertIsNotNone(self.achievement.unlocked_at)
