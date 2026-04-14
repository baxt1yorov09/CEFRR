"""
Tests for listening practice module.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Podcast, PodcastRating, ListeningSession, DictationExercise, DictationAttempt,
    AccentTraining, AccentQuiz, ListeningComprehension, ComprehensionQuestion,
    ComprehensionAttempt, VocabularyFromListening, ListeningProgress
)

User = get_user_model()


class PodcastModelTest(TestCase):
    """Test Podcast model."""
    
    def setUp(self):
        self.podcast = Podcast.objects.create(
            title="Test Podcast",
            description="A test podcast",
            host="Test Host",
            level="B1",
            topic="daily_life",
            duration_seconds=900,
            accent="american"
        )
    
    def test_podcast_creation(self):
        """Test podcast creation."""
        self.assertEqual(self.podcast.title, "Test Podcast")
        self.assertEqual(self.podcast.host, "Test Host")
        self.assertEqual(self.podcast.level, "B1")
        self.assertEqual(self.podcast.topic, "daily_life")
        self.assertTrue(self.podcast.is_active)
    
    def test_get_duration_display(self):
        """Test duration display."""
        self.assertEqual(self.podcast.get_duration_display(), "15m")
        
        self.podcast.duration_seconds = 3600
        self.podcast.save()
        self.assertEqual(self.podcast.get_duration_display(), "1h 0m")
    
    def test_update_rating(self):
        """Test rating update."""
        # Create ratings
        PodcastRating.objects.create(
            user=User.objects.create_user(
                email='user1@example.com',
                username='user1',
                password='testpass123'
            ),
            podcast=self.podcast,
            rating=4
        )
        PodcastRating.objects.create(
            user=User.objects.create_user(
                email='user2@example.com',
                username='user2',
                password='testpass123'
            ),
            podcast=self.podcast,
            rating=5
        )
        
        self.podcast.update_rating()
        self.assertEqual(self.podcast.average_rating, 4.5)
        self.assertEqual(self.podcast.rating_count, 2)


class ListeningSessionModelTest(TestCase):
    """Test ListeningSession model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.podcast = Podcast.objects.create(
            title="Test Podcast",
            host="Test Host",
            level="B1",
            duration_seconds=900
        )
        self.session = ListeningSession.objects.create(
            user=self.user,
            podcast=self.podcast,
            start_time=timezone.now()
        )
    
    def test_session_creation(self):
        """Test session creation."""
        self.assertEqual(self.session.user, self.user)
        self.assertEqual(self.session.podcast, self.podcast)
        self.assertFalse(self.session.is_completed)
        self.assertEqual(self.session.playback_speed, 1.0)
    
    def test_end_session(self):
        """Test ending session."""
        self.session.last_position = 800  # Near end
        self.session.end_session()
        
        self.assertTrue(self.session.is_completed)
        self.assertIsNotNone(self.session.end_time)
        self.assertGreater(self.session.duration_seconds, 0)
        self.assertGreater(self.session.completion_percentage, 80)


class DictationExerciseModelTest(TestCase):
    """Test DictationExercise model."""
    
    def setUp(self):
        self.exercise = DictationExercise.objects.create(
            title="Test Dictation",
            description="A test dictation exercise",
            audio_file="dictation/test.mp3",
            correct_text="The quick brown fox jumps over the lazy dog.",
            level="B1",
            difficulty="medium",
            max_replays=3,
            word_count=9
        )
    
    def test_exercise_creation(self):
        """Test exercise creation."""
        self.assertEqual(self.exercise.title, "Test Dictation")
        self.assertEqual(self.exercise.level, "B1")
        self.assertEqual(self.exercise.difficulty, "medium")
        self.assertEqual(self.exercise.max_replays, 3)
        self.assertTrue(self.exercise.is_active)
    
    def test_update_average_score(self):
        """Test average score update."""
        # Create attempts
        user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        
        DictationAttempt.objects.create(
            user=user1,
            exercise=self.exercise,
            user_text="The quick brown fox jumps over the lazy dog.",
            accuracy_score=100,
            time_taken_seconds=60
        )
        
        DictationAttempt.objects.create(
            user=user2,
            exercise=self.exercise,
            user_text="The quick brown fox jump over the lazy dog.",
            accuracy_score=88.9,
            time_taken_seconds=75
        )
        
        self.exercise.update_average_score()
        self.assertEqual(self.exercise.average_score, 94.45)
        self.assertEqual(self.exercise.attempts_count, 2)


class DictationAttemptModelTest(TestCase):
    """Test DictationAttempt model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.exercise = DictationExercise.objects.create(
            title="Test Dictation",
            correct_text="Hello world",
            level="B1"
        )
        self.attempt = DictationAttempt.objects.create(
            user=self.user,
            exercise=self.exercise,
            user_text="Hello world",
            time_taken_seconds=30
        )
    
    def test_attempt_creation(self):
        """Test attempt creation."""
        self.assertEqual(self.attempt.user, self.user)
        self.assertEqual(self.attempt.exercise, self.exercise)
        self.assertEqual(self.attempt.user_text, "Hello world")
    
    def test_calculate_accuracy(self):
        """Test accuracy calculation."""
        self.attempt.calculate_accuracy()
        
        self.assertEqual(self.attempt.accuracy_score, 100.0)
        self.assertTrue(self.attempt.is_correct)
        self.assertIn('correct_words', self.attempt.feedback)


class AccentTrainingModelTest(TestCase):
    """Test AccentTraining model."""
    
    def setUp(self):
        self.training = AccentTraining.objects.create(
            title="Accent Training",
            description="Test accent training",
            sentence="Hello, how are you today?",
            level="B1",
            category="basic"
        )
    
    def test_training_creation(self):
        """Test training creation."""
        self.assertEqual(self.training.title, "Accent Training")
        self.assertEqual(self.training.level, "B1")
        self.assertEqual(self.training.category, "basic")
        self.assertTrue(self.training.is_active)
    
    def test_increment_usage(self):
        """Test usage increment."""
        initial_count = self.training.usage_count
        self.training.increment_usage()
        
        self.training.refresh_from_db()
        self.assertEqual(self.training.usage_count, initial_count + 1)


class ListeningComprehensionModelTest(TestCase):
    """Test ListeningComprehension model."""
    
    def setUp(self):
        self.test = ListeningComprehension.objects.create(
            title="Test Comprehension",
            description="A test comprehension",
            audio_file="comprehension/test.mp3",
            level="B1",
            test_type="conversation",
            duration_seconds=300,
            question_count=5
        )
    
    def test_test_creation(self):
        """Test test creation."""
        self.assertEqual(self.test.title, "Test Comprehension")
        self.assertEqual(self.test.level, "B1")
        self.assertEqual(self.test.test_type, "conversation")
        self.assertEqual(self.test.question_count, 5)
        self.assertTrue(self.test.is_active)
    
    def test_update_average_score(self):
        """Test average score update."""
        # Create attempts
        user1 = User.objects.create_user(
            email='user1@example.com',
            username='user1',
            password='testpass123'
        )
        user2 = User.objects.create_user(
            email='user2@example.com',
            username='user2',
            password='testpass123'
        )
        
        ComprehensionAttempt.objects.create(
            user=user1,
            test=self.test,
            score=80,
            max_score=100,
            percentage=80.0,
            time_taken_minutes=5
        )
        
        ComprehensionAttempt.objects.create(
            user=user2,
            test=self.test,
            score=90,
            max_score=100,
            percentage=90.0,
            time_taken_minutes=4
        )
        
        self.test.update_average_score()
        self.assertEqual(self.test.average_score, 85.0)
        self.assertEqual(self.test.attempts_count, 2)


class ListeningProgressModelTest(TestCase):
    """Test ListeningProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.progress = ListeningProgress.objects.create(
            user=self.user,
            total_listening_time=120,
            podcasts_completed=2,
            current_streak_days=3,
            current_level="B1"
        )
    
    def test_progress_creation(self):
        """Test progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.total_listening_time, 120)
        self.assertEqual(self.progress.podcasts_completed, 2)
        self.assertEqual(self.progress.current_level, "B1")
    
    def test_update_streak(self):
        """Test streak update."""
        today = timezone.now().date()
        yesterday = today - timezone.timedelta(days=1)
        
        self.progress.last_practice_date = yesterday
        self.progress.save()
        
        self.progress.update_streak()
        self.assertEqual(self.progress.current_streak_days, 4)
        self.assertEqual(self.progress.last_practice_date, today)


class ListeningAPITest(APITestCase):
    """Test listening API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        self.podcast = Podcast.objects.create(
            title="Test Podcast",
            description="A test podcast",
            host="Test Host",
            level="B1",
            topic="daily_life",
            duration_seconds=900
        )
    
    def test_get_podcasts(self):
        """Test getting podcasts list."""
        url = '/api/v1/listening/podcasts/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Podcast")
    
    def test_get_podcast_detail(self):
        """Test getting podcast detail."""
        url = f'/api/v1/listening/podcasts/{self.podcast.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], "Test Podcast")
        self.assertEqual(response.data['host'], "Test Host")
    
    def test_rate_podcast(self):
        """Test rating podcast."""
        url = f'/api/v1/listening/podcasts/{self.podcast.id}/rate/'
        data = {
            'rating': 4,
            'review': 'Great podcast!'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['rating'], 4)
    
    def test_start_listening_session(self):
        """Test starting listening session."""
        url = '/api/v1/listening/sessions/'
        data = {
            'podcast_id': self.podcast.id,
            'playback_speed': 1.25,
            'volume_level': 0.8
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['podcast'], self.podcast.id)
        self.assertEqual(response.data['playback_speed'], 1.25)
    
    def test_update_listening_session(self):
        """Test updating listening session."""
        # Create session first
        session = ListeningSession.objects.create(
            user=self.user,
            podcast=self.podcast,
            start_time=timezone.now()
        )
        
        url = f'/api/v1/listening/sessions/{session.id}/'
        data = {
            'last_position': 450,
            'is_completed': False
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['last_position'], 450)
    
    def test_end_listening_session(self):
        """Test ending listening session."""
        # Create session first
        session = ListeningSession.objects.create(
            user=self.user,
            podcast=self.podcast,
            start_time=timezone.now(),
            last_position=800
        )
        
        url = f'/api/v1/listening/sessions/{session.id}/end/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['completion_percentage'] > 80)
    
    def test_get_dictation_exercises(self):
        """Test getting dictation exercises."""
        # Create exercise first
        DictationExercise.objects.create(
            title="Test Dictation",
            correct_text="Hello world",
            level="B1"
        )
        
        url = '/api/v1/listening/dictation/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Dictation")
    
    def test_attempt_dictation(self):
        """Test attempting dictation."""
        exercise = DictationExercise.objects.create(
            title="Test Dictation",
            correct_text="Hello world",
            level="B1"
        )
        
        url = '/api/v1/listening/dictation/attempt/'
        data = {
            'exercise_id': exercise.id,
            'user_text': "Hello world",
            'time_taken_seconds': 30,
            'replays_used': 1
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['accuracy_score'], 100.0)
        self.assertTrue(response.data['is_correct'])
    
    def test_get_accent_training(self):
        """Test getting accent training."""
        # Create training first
        AccentTraining.objects.create(
            title="Accent Training",
            sentence="Hello world",
            level="B1"
        )
        
        url = '/api/v1/listening/accent/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Accent Training")
    
    def test_attempt_accent_quiz(self):
        """Test attempting accent quiz."""
        training = AccentTraining.objects.create(
            title="Accent Training",
            sentence="Hello world",
            level="B1"
        )
        
        url = '/api/v1/listening/accent/quiz/'
        data = {
            'training_id': training.id,
            'played_accent': 'american',
            'user_guess': 'american'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_correct'])
    
    def test_get_comprehension_tests(self):
        """Test getting comprehension tests."""
        # Create test first
        ListeningComprehension.objects.create(
            title="Test Comprehension",
            level="B1",
            test_type="conversation",
            duration_seconds=300
        )
        
        url = '/api/v1/listening/comprehension/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Comprehension")
    
    def test_start_comprehension_test(self):
        """Test starting comprehension test."""
        test = ListeningComprehension.objects.create(
            title="Test Comprehension",
            level="B1",
            test_type="conversation",
            duration_seconds=300
        )
        
        url = f'/api/v1/listening/comprehension/{test.id}/start/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('attempt_id', response.data)
    
    def test_submit_comprehension_test(self):
        """Test submitting comprehension test."""
        test = ListeningComprehension.objects.create(
            title="Test Comprehension",
            level="B1",
            test_type="conversation",
            duration_seconds=300
        )
        
        # Create question
        ComprehensionQuestion.objects.create(
            test=test,
            question_text="What is the main topic?",
            question_type="multiple_choice",
            options=["A", "B", "C", "D"],
            correct_answer="A",
            question_number=1
        )
        
        # Start test
        attempt = ComprehensionAttempt.objects.create(
            user=self.user,
            test=test,
            started_at=timezone.now()
        )
        
        url = f'/api/v1/listening/comprehension/submit/{attempt.id}/'
        data = {
            'answers': {"1": "A"},
            'time_taken_minutes': 5
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['score'], 1)
    
    def test_listening_stats(self):
        """Test listening statistics."""
        url = '/api/v1/listening/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_listening_time', response.data)
        self.assertIn('current_streak_days', response.data)
        self.assertIn('average_dictation_score', response.data)
    
    def test_podcast_search(self):
        """Test podcast search."""
        url = '/api/v1/listening/podcasts/search/?query=Test'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['podcasts']), 1)
        self.assertEqual(response.data['podcasts'][0]['title'], "Test Podcast")
    
    def test_listening_recommendations(self):
        """Test listening recommendations."""
        url = '/api/v1/listening/recommendations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('podcasts', response.data)
        self.assertIn('dictation_exercises', response.data)
        self.assertIn('comprehension_tests', response.data)
        self.assertTrue(response.data['personalized'])
    
    def test_download_podcast(self):
        """Test podcast download."""
        # This would require actual file, so we'll test the endpoint exists
        url = f'/api/v1/listening/podcasts/{self.podcast.id}/download/'
        response = self.client.get(url)
        
        # Should return 404 since no actual file
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
