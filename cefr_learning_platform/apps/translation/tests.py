"""
Tests for translation and language learning tools.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Translation, Phrasebook, Phrase, TranslationHistory, LanguagePair,
    TranslationCache, GrammarNote, ContextExample, UserVocabulary, Idiom,
    ConversationPractice, VoiceRecording, TranslationRequest
)

User = get_user_model()


class TranslationModelTest(TestCase):
    """Test Translation model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.translation = Translation.objects.create(
            user=self.user,
            source_text='Men bugun do\'stimlar bilan kinodavdim',
            source_language='uz',
            target_text='I went to the cinema with my friends today',
            target_language='en'
        )
    
    def test_translation_creation(self):
        """Test translation creation."""
        self.assertEqual(self.translation.user, self.user)
        self.assertEqual(self.translation.source_language, 'uz')
        self.assertEqual(self.translation.target_language, 'en')
        self.assertFalse(self.translation.is_saved)
        self.assertFalse(self.translation.is_favorite)
    
    def test_language_display(self):
        """Test language display methods."""
        self.assertEqual(self.translation.get_source_language_display(), 'Uzbek')
        self.assertEqual(self.translation.get_target_language_display(), 'English')
    
    def test_str_representation(self):
        """Test string representation."""
        str_repr = str(self.translation)
        self.assertIn('Men bugun do\'stimlar', str_repr)
        self.assertIn('I went to the cinema', str_repr)


class PhrasebookModelTest(TestCase):
    """Test Phrasebook model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.phrasebook = Phrasebook.objects.create(
            user=self.user,
            name='Daily Phrases',
            category='daily',
            description='Common daily phrases'
        )
    
    def test_phrasebook_creation(self):
        """Test phrasebook creation."""
        self.assertEqual(self.phrasebook.user, self.user)
        self.assertEqual(self.phrasebook.name, 'Daily Phrases')
        self.assertEqual(self.phrasebook.category, 'daily')
        self.assertFalse(self.phrasebook.is_public)
    
    def test_get_phrase_count(self):
        """Test getting phrase count."""
        self.assertEqual(self.phrasebook.get_phrase_count(), 0)
        
        # Add a phrase
        Phrase.objects.create(
            phrasebook=self.phrasebook,
            source_phrase='Salom',
            target_phrase='Hello',
            source_language='uz',
            target_language='en'
        )
        
        self.assertEqual(self.phrasebook.get_phrase_count(), 1)


class PhraseModelTest(TestCase):
    """Test Phrase model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.phrasebook = Phrasebook.objects.create(
            user=self.user,
            name='Test Phrases',
            category='test'
        )
        self.phrase = Phrase.objects.create(
            phrasebook=self.phrasebook,
            source_phrase='Salom',
            target_phrase='Hello',
            source_language='uz',
            target_language='en'
        )
    
    def test_phrase_creation(self):
        """Test phrase creation."""
        self.assertEqual(self.phrase.phrasebook, self.phrasebook)
        self.assertEqual(self.phrase.source_phrase, 'Salom')
        self.assertEqual(self.phrase.target_phrase, 'Hello')
        self.assertEqual(self.phrase.difficulty, 'beginner')
    
    def test_mark_practiced(self):
        """Test marking phrase as practiced."""
        initial_count = self.phrase.practice_count
        self.phrase.mark_practiced()
        
        self.phrase.refresh_from_db()
        self.assertEqual(self.phrase.practice_count, initial_count + 1)
        self.assertIsNotNone(self.phrase.last_practiced)


class UserVocabularyModelTest(TestCase):
    """Test UserVocabulary model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.vocabulary = UserVocabulary.objects.create(
            user=self.user,
            word='hello',
            definition='A greeting',
            difficulty='beginner'
        )
    
    def test_vocabulary_creation(self):
        """Test vocabulary creation."""
        self.assertEqual(self.vocabulary.user, self.user)
        self.assertEqual(self.vocabulary.word, 'hello')
        self.assertEqual(self.vocabulary.difficulty, 'beginner')
    
    def test_add_translation(self):
        """Test adding translation to vocabulary."""
        self.vocabulary.add_translation('uz', 'salom', 'salomlash')
        
        self.vocabulary.refresh_from_db()
        self.assertIn('uz', self.vocabulary.translations)
        self.assertEqual(self.vocabulary.translations['uz']['translation'], 'salom')
    
    def test_get_translation(self):
        """Test getting translation."""
        self.vocabulary.add_translation('uz', 'salom')
        
        translation = self.vocabulary.get_translation('uz')
        self.assertEqual(translation, 'salom')
        
        # Test non-existent translation
        translation = self.vocabulary.get_translation('fr')
        self.assertEqual(translation, 'hello')


class TranslationAPITest(APITestCase):
    """Test translation API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_create_translation(self):
        """Test creating translation."""
        url = '/api/v1/translation/translations/'
        data = {
            'source_text': 'Men bugun do\'stimlar bilan kinodavdim',
            'source_language': 'uz',
            'target_language': 'en',
            'category': 'daily'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('source_text', response.data)
        self.assertIn('target_text', response.data)
        self.assertEqual(response.data['source_language'], 'uz')
        self.assertEqual(response.data['target_language'], 'en')
    
    def test_get_translations(self):
        """Test getting user translations."""
        # Create a translation first
        Translation.objects.create(
            user=self.user,
            source_text='Salom',
            source_language='uz',
            target_text='Hello',
            target_language='en'
        )
        
        url = '/api/v1/translation/translations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['source_text'], 'Salom')
    
    def test_translation_filters(self):
        """Test translation filtering."""
        # Create translations with different languages
        Translation.objects.create(
            user=self.user,
            source_text='Salom',
            source_language='uz',
            target_text='Hello',
            target_language='en'
        )
        Translation.objects.create(
            user=self.user,
            source_text='Hello',
            source_language='en',
            target_text='Salom',
            target_language='uz'
        )
        
        # Filter by source language
        url = '/api/v1/translation/translations/?source_language=uz'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['source_language'], 'uz')
    
    def test_save_translation(self):
        """Test saving translation."""
        translation = Translation.objects.create(
            user=self.user,
            source_text='Test',
            source_language='uz',
            target_text='Test',
            target_language='en'
        )
        
        url = f'/api/v1/translation/translations/{translation.id}/save/'
        data = {'is_saved': True}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_saved'])
        
        translation.refresh_from_db()
        self.assertTrue(translation.is_saved)
    
    def test_favorite_translation(self):
        """Test favoriting translation."""
        translation = Translation.objects.create(
            user=self.user,
            source_text='Test',
            source_language='uz',
            target_text='Test',
            target_language='en'
        )
        
        url = f'/api/v1/translation/translations/{translation.id}/favorite/'
        data = {'is_favorite': True}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_favorite'])
        
        translation.refresh_from_db()
        self.assertTrue(translation.is_favorite)


class PhrasebookAPITest(APITestCase):
    """Test phrasebook API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_create_phrasebook(self):
        """Test creating phrasebook."""
        url = '/api/v1/translation/phrasebooks/'
        data = {
            'name': 'Daily Phrases',
            'category': 'daily',
            'description': 'Common daily phrases'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'Daily Phrases')
        self.assertEqual(response.data['category'], 'daily')
    
    def test_get_phrasebooks(self):
        """Test getting user phrasebooks."""
        # Create a phrasebook first
        Phrasebook.objects.create(
            user=self.user,
            name='Test Phrases',
            category='test'
        )
        
        url = '/api/v1/translation/phrasebooks/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Test Phrases')
    
    def test_add_phrase_to_phrasebook(self):
        """Test adding phrase to phrasebook."""
        phrasebook = Phrasebook.objects.create(
            user=self.user,
            name='Test Phrases',
            category='test'
        )
        
        url = f'/api/v1/translation/phrasebooks/{phrasebook.id}/phrases/'
        data = {
            'source_phrase': 'Salom',
            'target_phrase': 'Hello',
            'source_language': 'uz',
            'target_language': 'en'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['source_phrase'], 'Salom')
        self.assertEqual(response.data['target_phrase'], 'Hello')


class VocabularyAPITest(APITestCase):
    """Test vocabulary API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_add_vocabulary(self):
        """Test adding word to vocabulary."""
        url = '/api/v1/translation/vocabulary/add/'
        data = {
            'word': 'hello',
            'definition': 'A greeting',
            'difficulty': 'beginner',
            'translations': {
                'uz': {
                    'translation': 'salom',
                    'definition': 'salomlash'
                }
            }
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('vocabulary_id', response.data)
    
    def test_get_vocabulary(self):
        """Test getting user vocabulary."""
        # Create vocabulary entry first
        UserVocabulary.objects.create(
            user=self.user,
            word='hello',
            definition='A greeting',
            difficulty='beginner'
        )
        
        url = '/api/v1/translation/vocabulary/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['word'], 'hello')
    
    def test_add_existing_vocabulary(self):
        """Test adding existing vocabulary."""
        # Create vocabulary entry first
        vocabulary = UserVocabulary.objects.create(
            user=self.user,
            word='hello',
            definition='A greeting',
            difficulty='beginner'
        )
        
        url = '/api/v1/translation/vocabulary/add/'
        data = {
            'word': 'hello',
            'translations': {
                'uz': {
                    'translation': 'salom'
                }
            }
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('already exists', response.data['message'])


class VoiceRecordingAPITest(APITestCase):
    """Test voice recording API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        self.phrasebook = Phrasebook.objects.create(
            user=self.user,
            name='Test Phrases',
            category='test'
        )
        self.phrase = Phrase.objects.create(
            phrasebook=self.phrasebook,
            source_phrase='Salom',
            target_phrase='Hello',
            source_language='uz',
            target_language='en'
        )
    
    def test_upload_voice_recording(self):
        """Test uploading voice recording."""
        url = '/api/v1/translation/voice-recordings/upload/'
        
        # Create a mock audio file
        from django.core.files.uploadedfile import SimpleUploadedFile
        audio_file = SimpleUploadedFile(
            "test_audio.mp3",
            b"fake audio content",
            content_type="audio/mpeg"
        )
        
        data = {
            'phrase_id': self.phrase.id,
            'audio_file': audio_file
        }
        
        response = self.client.post(url, data, format='multipart')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('recording_id', response.data)
        self.assertIn('pronunciation_score', response.data)


class TranslationStatsAPITest(APITestCase):
    """Test translation statistics API."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_translation_stats(self):
        """Test getting translation statistics."""
        # Create some translations
        Translation.objects.create(
            user=self.user,
            source_text='Salom',
            source_language='uz',
            target_text='Hello',
            target_language='en',
            is_saved=True
        )
        Translation.objects.create(
            user=self.user,
            source_text='Rahmat',
            source_language='uz',
            target_text='Thank you',
            target_language='en',
            is_favorite=True
        )
        
        url = '/api/v1/translation/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_translations', response.data)
        self.assertIn('saved_translations', response.data)
        self.assertIn('favorite_translations', response.data)
        self.assertEqual(response.data['total_translations'], 2)
        self.assertEqual(response.data['saved_translations'], 1)
        self.assertEqual(response.data['favorite_translations'], 1)


class BatchTranslationAPITest(APITestCase):
    """Test batch translation API."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_batch_translation(self):
        """Test batch translation."""
        url = '/api/v1/translation/batch/'
        data = {
            'texts': ['Salom', 'Rahmat', 'Xayr'],
            'source_language': 'uz',
            'target_language': 'en'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('request_id', response.data)
        self.assertIn('translations', response.data)
        self.assertEqual(len(response.data['translations']), 3)
    
    def test_batch_translation_validation(self):
        """Test batch translation validation."""
        url = '/api/v1/translation/batch/'
        data = {
            'texts': [],  # Empty texts
            'source_language': 'uz',
            'target_language': 'en'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
    
    def test_batch_translation_too_many_texts(self):
        """Test batch translation with too many texts."""
        url = '/api/v1/translation/batch/'
        data = {
            'texts': ['text'] * 101,  # More than 100 texts
            'source_language': 'uz',
            'target_language': 'en'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class ConversationPracticeAPITest(APITestCase):
    """Test conversation practice API."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_start_conversation(self):
        """Test starting conversation practice."""
        url = '/api/v1/translation/conversations/start/'
        response = self.client.post(url, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('id', response.data)
        self.assertIn('title', response.data)
        self.assertIn('turns', response.data)
    
    def test_get_conversations(self):
        """Test getting conversation practice sessions."""
        # Create a conversation first
        ConversationPractice.objects.create(
            user=self.user,
            title='Test Conversation',
            scenario='restaurant',
            difficulty='beginner'
        )
        
        url = '/api/v1/translation/conversations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Conversation')
