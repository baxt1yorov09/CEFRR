"""
Tests for vocabulary app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import VocabularyWord, UserVocabulary, VocabularySet

User = get_user_model()


class VocabularyWordModelTest(TestCase):
    """Test VocabularyWord model."""
    
    def setUp(self):
        self.word = VocabularyWord.objects.create(
            word='test',
            definition='a test word',
            example_sentence='This is a test.',
            level='A1',
            part_of_speech='noun'
        )
    
    def test_word_creation(self):
        """Test vocabulary word creation."""
        self.assertEqual(self.word.word, 'test')
        self.assertEqual(self.word.level, 'A1')
        self.assertEqual(self.word.part_of_speech, 'noun')
    
    def test_word_str(self):
        """Test word string representation."""
        self.assertEqual(str(self.word), 'test (A1)')


class UserVocabularyModelTest(TestCase):
    """Test UserVocabulary model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.word = VocabularyWord.objects.create(
            word='test',
            definition='a test word',
            example_sentence='This is a test.',
            level='A1',
            part_of_speech='noun'
        )
        self.user_vocab = UserVocabulary.objects.create(
            user=self.user,
            word=self.word
        )
    
    def test_user_vocabulary_creation(self):
        """Test user vocabulary creation."""
        self.assertEqual(self.user_vocab.user, self.user)
        self.assertEqual(self.user_vocab.word, self.word)
        self.assertEqual(self.user_vocab.repetitions, 0)
        self.assertEqual(self.user_vocab.mastery_level, 0)
    
    def test_calculate_next_review(self):
        """Test spaced repetition calculation."""
        # Perfect recall (quality=5)
        self.user_vocab.calculate_next_review(5)
        self.assertEqual(self.user_vocab.repetitions, 1)
        self.assertEqual(self.user_vocab.interval_days, 1)
        
        # Another perfect recall
        self.user_vocab.calculate_next_review(5)
        self.assertEqual(self.user_vocab.repetitions, 2)
        self.assertEqual(self.user_vocab.interval_days, 6)
    
    def test_mastery_level_calculation(self):
        """Test mastery level calculation."""
        self.user_vocab.times_seen = 10
        self.user_vocab.times_correct = 8
        self.user_vocab.calculate_next_review(5)
        self.assertEqual(self.user_vocab.mastery_level, 80)


class VocabularyAPITest(APITestCase):
    """Test vocabulary API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.word = VocabularyWord.objects.create(
            word='test',
            definition='a test word',
            example_sentence='This is a test.',
            level='A1',
            part_of_speech='noun'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_vocabulary_words(self):
        """Test getting vocabulary words list."""
        url = '/api/v1/vocabulary/words/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['word'], 'test')
    
    def test_add_word_to_vocabulary(self):
        """Test adding word to user vocabulary."""
        url = '/api/v1/vocabulary/my-words/add/'
        data = {
            'word_id': self.word.id,
            'source': 'manual',
            'personal_notes': 'My note'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['word']['word'], 'test')
        self.assertEqual(response.data['personal_notes'], 'My note')
    
    def test_get_user_vocabulary(self):
        """Test getting user vocabulary list."""
        # Add word to user vocabulary
        UserVocabulary.objects.create(user=self.user, word=self.word)
        
        url = '/api/v1/vocabulary/my-words/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['word']['word'], 'test')
    
    def test_vocabulary_review(self):
        """Test vocabulary review."""
        user_vocab = UserVocabulary.objects.create(user=self.user, word=self.word)
        
        url = '/api/v1/vocabulary/my-words/review/'
        data = {
            'user_vocabulary_id': user_vocab.id,
            'quality': 5
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('next_review', response.data)
        self.assertIn('mastery_level', response.data)
    
    def test_vocabulary_stats(self):
        """Test vocabulary statistics."""
        url = '/api/v1/vocabulary/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_words', response.data)
        self.assertIn('mastered_words', response.data)
        self.assertIn('words_to_review', response.data)


class VocabularySetTest(APITestCase):
    """Test vocabulary sets."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.word1 = VocabularyWord.objects.create(
            word='test1',
            definition='test word 1',
            example_sentence='Test 1.',
            level='A1',
            part_of_speech='noun'
        )
        self.word2 = VocabularyWord.objects.create(
            word='test2',
            definition='test word 2',
            example_sentence='Test 2.',
            level='A1',
            part_of_speech='verb'
        )
        self.vocab_set = VocabularySet.objects.create(
            name='Test Set',
            description='A test vocabulary set',
            set_type='topic',
            target_level='A1',
            is_published=True
        )
        self.vocab_set.words.add(self.word1, self.word2)
        
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_vocabulary_sets(self):
        """Test getting vocabulary sets list."""
        url = '/api/v1/vocabulary/sets/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Test Set')
    
    def test_get_vocabulary_set_detail(self):
        """Test getting vocabulary set details."""
        url = f'/api/v1/vocabulary/sets/{self.vocab_set.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], 'Test Set')
        self.assertEqual(len(response.data['words']), 2)
