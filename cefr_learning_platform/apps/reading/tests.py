"""
Tests for reading app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Article, UserReadingProgress, ComprehensionQuestion

User = get_user_model()


class ArticleModelTest(TestCase):
    """Test Article model."""
    
    def setUp(self):
        self.article = Article.objects.create(
            title='Test Article',
            content='This is a test article content. It has multiple sentences.',
            level='A1',
            article_type='news',
            is_published=True
        )
    
    def test_article_creation(self):
        """Test article creation."""
        self.assertEqual(self.article.title, 'Test Article')
        self.assertEqual(self.article.level, 'A1')
        self.assertEqual(self.article.article_type, 'news')
        self.assertTrue(self.article.is_published)
    
    def test_article_str(self):
        """Test article string representation."""
        self.assertEqual(str(self.article), 'Test Article')
    
    def test_calculate_reading_metrics(self):
        """Test reading metrics calculation."""
        self.article.calculate_reading_metrics()
        
        self.assertGreater(self.article.word_count, 0)
        self.assertGreater(self.article.estimated_reading_time, 0)
        self.assertGreater(self.article.avg_sentence_length, 0)
        self.assertGreaterEqual(self.article.difficulty_score, 0)


class UserReadingProgressModelTest(TestCase):
    """Test UserReadingProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.article = Article.objects.create(
            title='Test Article',
            content='This is a test article content.',
            level='A1',
            article_type='news',
            is_published=True
        )
        self.progress = UserReadingProgress.objects.create(
            user=self.user,
            article=self.article
        )
    
    def test_progress_creation(self):
        """Test reading progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.article, self.article)
        self.assertEqual(self.progress.words_read, 0)
        self.assertFalse(self.progress.is_completed)
    
    def test_update_progress(self):
        """Test progress update."""
        self.progress.update_progress(words_read=100, reading_time_seconds=60)
        
        self.assertEqual(self.progress.words_read, 100)
        self.assertEqual(self.progress.total_reading_time, 60)
        self.assertGreater(self.progress.reading_speed_wpm, 0)


class ReadingAPITest(APITestCase):
    """Test reading API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.article = Article.objects.create(
            title='Test Article',
            content='This is a test article content with multiple sentences.',
            level='A1',
            article_type='news',
            is_published=True
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_articles(self):
        """Test getting articles list."""
        url = '/api/v1/reading/articles/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Article')
    
    def test_get_article_detail(self):
        """Test getting article details."""
        url = f'/api/v1/reading/articles/{self.article.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Test Article')
        self.assertIn('content', response.data)
    
    def test_update_reading_progress(self):
        """Test updating reading progress."""
        url = '/api/v1/reading/progress/update/'
        data = {
            'article_id': self.article.id,
            'words_read': 50,
            'current_position': 200,
            'reading_time_seconds': 30
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('percentage_read', response.data)
        self.assertIn('words_read', response.data)
    
    def test_bookmark_article(self):
        """Test bookmarking an article."""
        url = f'/api/v1/reading/articles/{self.article.id}/bookmark/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_bookmarked'])
        
        # Test unbookmarking
        response = self.client.post(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(response.data['is_bookmarked'])
    
    def test_rate_article(self):
        """Test rating an article."""
        url = f'/api/v1/reading/articles/{self.article.id}/rate/'
        data = {'rating': 5}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['rating'], 5)
    
    def test_get_reading_progress(self):
        """Test getting user's reading progress."""
        # Create some progress first
        UserReadingProgress.objects.create(
            user=self.user,
            article=self.article,
            percentage_read=50,
            is_completed=False
        )
        
        url = '/api/v1/reading/progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['percentage_read'], 50)
    
    def test_create_comprehension_question(self):
        """Test creating comprehension questions."""
        question = ComprehensionQuestion.objects.create(
            article=self.article,
            question_text='What is this article about?',
            question_type='short_answer',
            correct_answer='Test',
            position=1
        )
        
        url = f'/api/v1/reading/articles/{self.article.id}/questions/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['question_text'], 'What is this article about?')
    
    def test_answer_question(self):
        """Test answering comprehension questions."""
        question = ComprehensionQuestion.objects.create(
            article=self.article,
            question_text='What is this article about?',
            question_type='short_answer',
            correct_answer='Test',
            position=1
        )
        
        url = '/api/v1/reading/questions/answer/'
        data = {
            'question_id': question.id,
            'answer': 'Test',
            'time_taken_seconds': 10
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_correct'])
        self.assertEqual(response.data['points_earned'], question.points)
    
    def test_reading_stats(self):
        """Test reading statistics."""
        url = '/api/v1/reading/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_articles', response.data)
        self.assertIn('total_words', response.data)
        self.assertIn('average_speed_wpm', response.data)
    
    def test_article_search(self):
        """Test searching articles."""
        # Create another article
        Article.objects.create(
            title='Another Article',
            content='Different content here.',
            level='B1',
            article_type='story',
            is_published=True
        )
        
        url = '/api/v1/reading/articles/?search=Test'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Article')
    
    def test_article_filter_by_level(self):
        """Test filtering articles by level."""
        # Create another article with different level
        Article.objects.create(
            title='B1 Article',
            content='Content for B1 level.',
            level='B1',
            article_type='story',
            is_published=True
        )
        
        url = '/api/v1/reading/articles/?level=A1'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['level'], 'A1')
