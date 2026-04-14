"""
Tests for writing practice module.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    WritingPrompt, WritingTemplate, WritingAttempt, GrammarCorrection,
    WritingReview, WritingProgress, WritingChallenge, UserChallengeProgress,
    WritingVocabulary, WritingFeedback, WritingStreak
)

User = get_user_model()


class WritingPromptModelTest(TestCase):
    """Test WritingPrompt model."""
    
    def setUp(self):
        self.prompt = WritingPrompt.objects.create(
            title="Test Prompt",
            description="A test writing prompt",
            level="B1",
            prompt_type="opinion",
            min_words=150,
            time_limit_minutes=30
        )
    
    def test_prompt_creation(self):
        """Test prompt creation."""
        self.assertEqual(self.prompt.title, "Test Prompt")
        self.assertEqual(self.prompt.level, "B1")
        self.assertEqual(self.prompt.prompt_type, "opinion")
        self.assertEqual(self.prompt.min_words, 150)
        self.assertTrue(self.prompt.is_active)
    
    def test_update_average_score(self):
        """Test average score update."""
        # Create attempts with scores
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
        
        WritingAttempt.objects.create(
            user=user1,
            prompt=self.prompt,
            content="Test essay content",
            overall_score=80.0
        )
        
        WritingAttempt.objects.create(
            user=user2,
            prompt=self.prompt,
            content="Another test essay",
            overall_score=90.0
        )
        
        self.prompt.update_average_score()
        self.assertEqual(self.prompt.average_score, 85.0)
        self.assertEqual(self.prompt.attempts_count, 2)


class WritingTemplateModelTest(TestCase):
    """Test WritingTemplate model."""
    
    def setUp(self):
        self.template = WritingTemplate.objects.create(
            title="Opinion Essay Template",
            description="Template for opinion essays",
            template_type="opinion_essay",
            level="B1"
        )
    
    def test_template_creation(self):
        """Test template creation."""
        self.assertEqual(self.template.title, "Opinion Essay Template")
        self.assertEqual(self.template.template_type, "opinion_essay")
        self.assertEqual(self.template.level, "B1")
        self.assertTrue(self.template.is_active)
    
    def test_increment_usage(self):
        """Test usage increment."""
        initial_count = self.template.usage_count
        self.template.increment_usage()
        
        self.template.refresh_from_db()
        self.assertEqual(self.template.usage_count, initial_count + 1)


class WritingAttemptModelTest(TestCase):
    """Test WritingAttempt model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.prompt = WritingPrompt.objects.create(
            title="Test Prompt",
            description="A test prompt",
            level="B1",
            prompt_type="opinion"
        )
        self.attempt = WritingAttempt.objects.create(
            user=self.user,
            prompt=self.prompt,
            content="This is a test essay about the topic."
        )
    
    def test_attempt_creation(self):
        """Test attempt creation."""
        self.assertEqual(self.attempt.user, self.user)
        self.assertEqual(self.attempt.prompt, self.prompt)
        self.assertEqual(self.attempt.status, 'draft')
    
    def test_calculate_word_count(self):
        """Test word count calculation."""
        self.attempt.calculate_word_count()
        self.assertEqual(self.attempt.word_count, 9)  # "This is a test essay about the topic."
    
    def test_submit_for_review(self):
        """Test submitting for review."""
        self.attempt.submit_for_review()
        
        self.assertEqual(self.attempt.status, 'submitted')
        self.assertIsNotNone(self.attempt.submitted_at)
    
    def test_complete_review(self):
        """Test completing review."""
        self.attempt.submit_for_review()
        self.attempt.complete_review()
        
        self.assertEqual(self.attempt.status, 'completed')
        self.assertIsNotNone(self.attempt.reviewed_at)


class GrammarCorrectionModelTest(TestCase):
    """Test GrammarCorrection model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.prompt = WritingPrompt.objects.create(
            title="Test Prompt",
            description="A test prompt",
            level="B1"
        )
        self.attempt = WritingAttempt.objects.create(
            user=self.user,
            prompt=self.prompt,
            content="Test content"
        )
        self.correction = GrammarCorrection.objects.create(
            attempt=self.attempt,
            error_type="grammar",
            severity="moderate",
            original_text="dont",
            corrected_text="don't",
            explanation="Use apostrophe in contractions",
            start_position=0,
            end_position=4
        )
    
    def test_correction_creation(self):
        """Test correction creation."""
        self.assertEqual(self.correction.attempt, self.attempt)
        self.assertEqual(self.correction.error_type, "grammar")
        self.assertEqual(self.correction.severity, "moderate")
        self.assertEqual(self.correction.original_text, "dont")
    
    def test_mark_learned(self):
        """Test marking correction as learned."""
        self.assertFalse(self.correction.is_learned)
        
        self.correction.mark_learned()
        self.assertTrue(self.correction.is_learned)
        self.assertIsNotNone(self.correction.last_reviewed)


class WritingReviewModelTest(TestCase):
    """Test WritingReview model."""
    
    def setUp(self):
        self.reviewer = User.objects.create_user(
            email='reviewer@example.com',
            username='reviewer',
            password='testpass123'
        )
        self.writer = User.objects.create_user(
            email='writer@example.com',
            username='writer',
            password='testpass123'
        )
        self.prompt = WritingPrompt.objects.create(
            title="Test Prompt",
            description="A test prompt",
            level="B1"
        )
        self.attempt = WritingAttempt.objects.create(
            user=self.writer,
            prompt=self.prompt,
            content="Test essay content"
        )
        self.review = WritingReview.objects.create(
            reviewer=self.reviewer,
            attempt=self.attempt,
            rating=4,
            feedback="Good essay with minor errors."
        )
    
    def test_review_creation(self):
        """Test review creation."""
        self.assertEqual(self.review.reviewer, self.reviewer)
        self.assertEqual(self.review.attempt, self.attempt)
        self.assertEqual(self.review.rating, 4)
        self.assertEqual(self.review.feedback, "Good essay with minor errors.")


class WritingProgressModelTest(TestCase):
    """Test WritingProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.progress = WritingProgress.objects.create(
            user=self.user,
            total_attempts=5,
            completed_attempts=3,
            current_streak_days=2,
            current_level="B1"
        )
    
    def test_progress_creation(self):
        """Test progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.total_attempts, 5)
        self.assertEqual(self.progress.completed_attempts, 3)
        self.assertEqual(self.progress.current_level, "B1")
    
    def test_update_streak(self):
        """Test streak update."""
        today = timezone.now().date()
        yesterday = today - timezone.timedelta(days=1)
        
        self.progress.last_writing_date = yesterday
        self.progress.save()
        
        self.progress.update_streak()
        self.assertEqual(self.progress.current_streak_days, 3)
        self.assertEqual(self.progress.last_writing_date, today)


class WritingAPITest(APITestCase):
    """Test writing API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        self.prompt = WritingPrompt.objects.create(
            title="Test Prompt",
            description="A test writing prompt",
            level="B1",
            prompt_type="opinion",
            min_words=150
        )
    
    def test_get_prompts(self):
        """Test getting prompts list."""
        url = '/api/v1/writing/prompts/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Prompt")
    
    def test_get_prompt_detail(self):
        """Test getting prompt detail."""
        url = f'/api/v1/writing/prompts/{self.prompt.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], "Test Prompt")
        self.assertEqual(response.data['level'], "B1")
    
    def test_create_writing_attempt(self):
        """Test creating writing attempt."""
        url = '/api/v1/writing/attempts/'
        data = {
            'prompt_id': self.prompt.id,
            'title': 'My Essay',
            'content': 'This is my essay about the topic. I think it is important because it helps people learn.',
            'time_taken_minutes': 25
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['prompt'], self.prompt.id)
        self.assertEqual(response.data['title'], 'My Essay')
        self.assertGreater(response.data['word_count'], 0)
    
    def test_update_writing_attempt(self):
        """Test updating writing attempt."""
        # Create attempt first
        attempt = WritingAttempt.objects.create(
            user=self.user,
            prompt=self.prompt,
            content="Original content"
        )
        
        url = f'/api/v1/writing/attempts/{attempt.id}/'
        data = {
            'title': 'Updated Essay',
            'content': 'This is the updated content of my essay.',
            'time_taken_minutes': 30
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Updated Essay')
        self.assertEqual(response.data['content'], 'This is the updated content of my essay.')
    
    def test_submit_for_review(self):
        """Test submitting attempt for review."""
        # Create attempt first
        attempt = WritingAttempt.objects.create(
            user=self.user,
            prompt=self.prompt,
            content="This is my essay for review."
        )
        
        url = '/api/v1/writing/attempts/submit/'
        data = {'attempt_id': attempt.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('feedback_id', response.data)
        self.assertIn('overall_score', response.data)
        
        # Check attempt status
        attempt.refresh_from_db()
        self.assertEqual(attempt.status, 'completed')
    
    def test_get_writing_templates(self):
        """Test getting writing templates."""
        # Create template first
        WritingTemplate.objects.create(
            title="Opinion Essay Template",
            description="Template for opinion essays",
            template_type="opinion_essay",
            level="B1"
        )
        
        url = '/api/v1/writing/templates/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Opinion Essay Template")
    
    def test_get_writing_progress(self):
        """Test getting writing progress."""
        url = '/api/v1/writing/progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_attempts', response.data)
        self.assertIn('current_level', response.data)
    
    def test_writing_stats(self):
        """Test writing statistics."""
        url = '/api/v1/writing/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_attempts', response.data)
        self.assertIn('current_streak_days', response.data)
        self.assertIn('average_score', response.data)
    
    def test_writing_challenges(self):
        """Test writing challenges."""
        # Create challenge first
        WritingChallenge.objects.create(
            title="Daily Writing Challenge",
            description="Write every day for a week",
            challenge_type="daily",
            target_attempts=7,
            coins_reward=100
        )
        
        url = '/api/v1/writing/challenges/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Daily Writing Challenge")
    
    def test_join_challenge(self):
        """Test joining writing challenge."""
        challenge = WritingChallenge.objects.create(
            title="Weekly Challenge",
            description="Write 3 essays this week",
            challenge_type="weekly",
            target_attempts=3
        )
        
        url = '/api/v1/writing/challenges/join/'
        data = {'challenge_id': challenge.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'in_progress')
    
    def test_get_writing_vocabulary(self):
        """Test getting writing vocabulary."""
        # Create vocabulary first
        WritingVocabulary.objects.create(
            user=self.user,
            source_type="prompt",
            source_id=self.prompt.id,
            word="example",
            definition="A sample or instance",
            example_sentence="This is an example of good writing."
        )
        
        url = '/api/v1/writing/vocabulary/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['word'], "example")
    
    def test_review_vocabulary(self):
        """Test reviewing vocabulary."""
        vocabulary = WritingVocabulary.objects.create(
            user=self.user,
            source_type="prompt",
            source_id=self.prompt.id,
            word="test",
            definition="A trial or examination",
            example_sentence="This is a test of the system."
        )
        
        url = f'/api/v1/writing/vocabulary/{vocabulary.id}/review/'
        data = {
            'mastery_score': 0.8,
            'is_learned': False
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['mastery_score'], 0.8)
    
    def test_writing_recommendations(self):
        """Test writing recommendations."""
        url = '/api/v1/writing/recommendations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('prompts', response.data)
        self.assertIn('templates', response.data)
        self.assertIn('next_challenges', response.data)
        self.assertTrue(response.data['personalized'])
    
    def test_prompt_search(self):
        """Test prompt search."""
        url = '/api/v1/writing/prompts/search/?query=Test'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['prompts']), 1)
        self.assertEqual(response.data['prompts'][0]['title'], "Test Prompt")
    
    def test_template_search(self):
        """Test template search."""
        # Create template first
        WritingTemplate.objects.create(
            title="Opinion Essay Template",
            description="Template for opinion essays",
            template_type="opinion_essay",
            level="B1"
        )
        
        url = '/api/v1/writing/templates/search/?template_type=opinion_essay'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['templates']), 1)
        self.assertEqual(response.data['templates'][0]['template_type'], "opinion_essay")
    
    def test_writing_analytics(self):
        """Test writing analytics."""
        url = '/api/v1/writing/analytics/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('writing_frequency', response.data)
        self.assertIn('performance_trends', response.data)
        self.assertIn('skill_progression', response.data)
    
    def test_writing_goals(self):
        """Test writing goals."""
        url = '/api/v1/writing/goals/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('daily_word_goal', response.data)
        self.assertIn('goal_completion_percentage', response.data)
        self.assertIn('streak_days', response.data)
    
    def test_writing_streaks(self):
        """Test writing streaks."""
        # Create streak first
        WritingStreak.objects.create(
            user=self.user,
            date=timezone.now().date(),
            words_written=200,
            attempts_made=1
        )
        
        url = '/api/v1/writing/streaks/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['words_written'], 200)
