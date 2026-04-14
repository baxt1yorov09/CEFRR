"""
Tests for social features app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Friendship, Conversation, ChatMessage, StudyGroup, GroupMembership,
    ForumCategory, ForumPost, ForumReply, Challenge
)

User = get_user_model()


class FriendshipModelTest(TestCase):
    """Test Friendship model."""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        self.friendship = Friendship.objects.create(
            from_user=self.user1,
            to_user=self.user2,
            message='Let\'s be friends!'
        )
    
    def test_friendship_creation(self):
        """Test friendship creation."""
        self.assertEqual(self.friendship.from_user, self.user1)
        self.assertEqual(self.friendship.to_user, self.user2)
        self.assertEqual(self.friendship.status, 'pending')
        self.assertEqual(self.friendship.message, 'Let\'s be friends!')
    
    def test_friendship_str(self):
        """Test friendship string representation."""
        self.assertEqual(str(self.friendship), f"{self.user1.email} → {self.user2.email} (pending)")
    
    def test_accept_friendship(self):
        """Test accepting friendship."""
        self.friendship.accept()
        self.assertEqual(self.friendship.status, 'accepted')
        self.assertIsNotNone(self.friendship.accepted_at)
    
    def test_decline_friendship(self):
        """Test declining friendship."""
        self.friendship.decline()
        self.assertEqual(self.friendship.status, 'declined')


class ConversationModelTest(TestCase):
    """Test Conversation model."""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            conversation_type='private'
        )
        self.conversation.participants.add(self.user1, self.user2)
    
    def test_conversation_creation(self):
        """Test conversation creation."""
        self.assertEqual(self.conversation.conversation_type, 'private')
        self.assertEqual(self.conversation.participants.count(), 2)
    
    def test_get_other_participant(self):
        """Test getting other participant in private chat."""
        other = self.conversation.get_other_participant(self.user1)
        self.assertEqual(other, self.user2)
    
    def test_is_participant(self):
        """Test checking if user is participant."""
        self.assertTrue(self.conversation.is_participant(self.user1))
        self.assertFalse(self.conversation.is_participant(User.objects.create_user(
            email='user3@example.com',
            username='user3',
            password='testpass123'
        )))


class ChatMessageModelTest(TestCase):
    """Test ChatMessage model."""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        self.conversation = Conversation.objects.create(
            conversation_type='private'
        )
        self.conversation.participants.add(self.user1, self.user2)
        self.message = ChatMessage.objects.create(
            conversation=self.conversation,
            sender=self.user1,
            message_type='text',
            text='Hello there!'
        )
    
    def test_message_creation(self):
        """Test message creation."""
        self.assertEqual(self.message.conversation, self.conversation)
        self.assertEqual(self.message.sender, self.user1)
        self.assertEqual(self.message.message_type, 'text')
        self.assertEqual(self.message.text, 'Hello there!')
        self.assertFalse(self.message.is_read)
    
    def test_mark_as_read(self):
        """Test marking message as read."""
        self.message.mark_as_read()
        self.assertTrue(self.message.is_read)
        self.assertIsNotNone(self.message.read_at)


class StudyGroupModelTest(TestCase):
    """Test StudyGroup model."""
    
    def setUp(self):
        self.admin = User.objects.create_user(
            email='admin@example.com',
            username='admin',
            password='testpass123'
        )
        self.group = StudyGroup.objects.create(
            name='IELTS Warriors',
            description='Group for IELTS preparation',
            topic='IELTS',
            admin=self.admin
        )
    
    def test_group_creation(self):
        """Test group creation."""
        self.assertEqual(self.group.name, 'IELTS Warriors')
        self.assertEqual(self.group.topic, 'IELTS')
        self.assertEqual(self.group.admin, self.admin)
        self.assertEqual(self.group.member_count, 0)
    
    def test_update_member_count(self):
        """Test updating member count."""
        # Add a member
        user = User.objects.create_user(
            email='member@example.com',
            username='member',
            password='testpass123'
        )
        GroupMembership.objects.create(
            group=self.group,
            user=user,
            status='active'
        )
        
        self.group.update_member_count()
        self.assertEqual(self.group.member_count, 1)


class ForumPostModelTest(TestCase):
    """Test ForumPost model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.category = ForumCategory.objects.create(
            name='General Discussion',
            description='General topics'
        )
        self.post = ForumPost.objects.create(
            category=self.category,
            author=self.user,
            title='Test Post',
            content='This is a test post.'
        )
    
    def test_post_creation(self):
        """Test post creation."""
        self.assertEqual(self.post.category, self.category)
        self.assertEqual(self.post.author, self.user)
        self.assertEqual(self.post.title, 'Test Post')
        self.assertEqual(self.post.content, 'This is a test post.')
        self.assertEqual(self.post.views_count, 0)
        self.assertEqual(self.post.reply_count, 0)
    
    def test_generate_slug(self):
        """Test slug generation."""
        self.assertEqual(self.post.slug, 'test-post')
    
    def test_get_vote_score(self):
        """Test vote score calculation."""
        self.post.upvotes = 5
        self.post.downvotes = 2
        self.assertEqual(self.post.get_vote_score(), 3)


class ForumReplyModelTest(TestCase):
    """Test ForumReply model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.category = ForumCategory.objects.create(
            name='General Discussion',
            description='General topics'
        )
        self.post = ForumPost.objects.create(
            category=self.category,
            author=self.user,
            title='Test Post',
            content='This is a test post.'
        )
        self.reply = ForumReply.objects.create(
            post=self.post,
            author=self.user,
            content='This is a test reply.'
        )
    
    def test_reply_creation(self):
        """Test reply creation."""
        self.assertEqual(self.reply.post, self.post)
        self.assertEqual(self.reply.author, self.user)
        self.assertEqual(self.reply.content, 'This is a test reply.')
        self.assertFalse(self.reply.is_best_answer)
    
    def test_get_vote_score(self):
        """Test vote score calculation."""
        self.reply.upvotes = 3
        self.reply.downvotes = 1
        self.assertEqual(self.reply.get_vote_score(), 2)


class ChallengeModelTest(TestCase):
    """Test Challenge model."""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        self.challenge = Challenge.objects.create(
            challenger=self.user1,
            challenged=self.user2,
            challenge_type='vocabulary',
            target_score=100,
            time_limit_minutes=30
        )
    
    def test_challenge_creation(self):
        """Test challenge creation."""
        self.assertEqual(self.challenge.challenger, self.user1)
        self.assertEqual(self.challenge.challenged, self.user2)
        self.assertEqual(self.challenge.challenge_type, 'vocabulary')
        self.assertEqual(self.challenge.status, 'pending')
        self.assertEqual(self.challenge.target_score, 100)
    
    def test_accept_challenge(self):
        """Test accepting challenge."""
        self.challenge.accept()
        self.assertEqual(self.challenge.status, 'accepted')
        self.assertIsNotNone(self.challenge.accepted_at)
    
    def test_start_challenge(self):
        """Test starting challenge."""
        self.challenge.accept()
        self.challenge.start()
        self.assertEqual(self.challenge.status, 'active')
        self.assertIsNotNone(self.challenge.started_at)
    
    def test_complete_challenge(self):
        """Test completing challenge."""
        self.challenge.accept()
        self.challenge.start()
        self.challenge.complete(challenger_score=85, challenged_score=92)
        
        self.assertEqual(self.challenge.status, 'completed')
        self.assertEqual(self.challenge.challenger_score, 85)
        self.assertEqual(self.challenge.challenged_score, 92)
        self.assertEqual(self.challenge.winner, self.user2)
        self.assertIsNotNone(self.challenge.completed_at)


class SocialAPITest(APITestCase):
    """Test social API endpoints."""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user1)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_send_friend_request(self):
        """Test sending friend request."""
        url = '/api/v1/social/friends/request/'
        data = {
            'to_user': self.user2.id,
            'message': 'Let\'s be friends!'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['to_user'], self.user2.id)
        self.assertEqual(response.data['status'], 'pending')
    
    def test_get_friend_requests(self):
        """Test getting friend requests."""
        # Create a friend request
        Friendship.objects.create(
            from_user=self.user2,
            to_user=self.user1,
            status='pending'
        )
        
        url = '/api/v1/social/friends/requests/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['from_user'], self.user2.id)
    
    def test_accept_friend_request(self):
        """Test accepting friend request."""
        friendship = Friendship.objects.create(
            from_user=self.user2,
            to_user=self.user1,
            status='pending'
        )
        
        url = f'/api/v1/social/friends/requests/{friendship.id}/accept/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'accepted')
    
    def test_create_study_group(self):
        """Test creating study group."""
        url = '/api/v1/social/groups/create/'
        data = {
            'name': 'Test Group',
            'description': 'A test study group',
            'topic': 'General',
            'level': 'B1'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'Test Group')
        self.assertEqual(response.data['admin'], self.user1.id)
    
    def test_create_forum_post(self):
        """Test creating forum post."""
        # Create category first
        category = ForumCategory.objects.create(
            name='General',
            description='General discussion'
        )
        
        url = '/api/v1/social/forum/posts/create/'
        data = {
            'category': category.id,
            'title': 'Test Post',
            'content': 'This is a test post content.'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['title'], 'Test Post')
        self.assertEqual(response.data['author'], self.user1.id)
    
    def test_create_challenge(self):
        """Test creating challenge."""
        url = '/api/v1/social/challenges/create/'
        data = {
            'challenged': self.user2.id,
            'challenge_type': 'vocabulary',
            'target_score': 100,
            'time_limit_minutes': 30
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['challenger'], self.user1.id)
        self.assertEqual(response.data['challenged'], self.user2.id)
        self.assertEqual(response.data['status'], 'pending')
    
    def test_get_social_stats(self):
        """Test getting social statistics."""
        url = '/api/v1/social/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('friends_count', response.data)
        self.assertIn('groups_count', response.data)
        self.assertIn('messages_sent', response.data)
    
    def test_get_friend_suggestions(self):
        """Test getting friend suggestions."""
        # Create another user
        user3 = User.objects.create_user(
            email='user3@example.com',
            username='user3',
            password='testpass123'
        )
        
        url = '/api/v1/social/friends/suggestions/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
