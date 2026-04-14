"""
Tests for movies and books app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Movie, UserMovieProgress, Book, UserBookProgress

User = get_user_model()


class MovieModelTest(TestCase):
    """Test Movie model."""
    
    def setUp(self):
        self.movie = Movie.objects.create(
            title='Test Movie',
            description='A test movie for learning English.',
            year=2023,
            duration_minutes=120,
            level='A1',
            genres=['comedy'],
            is_published=True
        )
    
    def test_movie_creation(self):
        """Test movie creation."""
        self.assertEqual(self.movie.title, 'Test Movie')
        self.assertEqual(self.movie.level, 'A1')
        self.assertEqual(self.movie.genres, ['comedy'])
        self.assertTrue(self.movie.is_published)
    
    def test_movie_str(self):
        """Test movie string representation."""
        self.assertEqual(str(self.movie), 'Test Movie (2023)')
    
    def test_completion_percentage(self):
        """Test completion percentage calculation."""
        self.movie.view_count = 100
        self.movie.completion_count = 50
        self.assertEqual(self.movie.completion_percentage, 50)


class BookModelTest(TestCase):
    """Test Book model."""
    
    def setUp(self):
        self.book = Book.objects.create(
            title='Test Book',
            description='A test book for learning English.',
            author='Test Author',
            publication_year=2023,
            level='A1',
            book_type='ebook',
            genres=['fiction'],
            is_published=True
        )
    
    def test_book_creation(self):
        """Test book creation."""
        self.assertEqual(self.book.title, 'Test Book')
        self.assertEqual(self.book.author, 'Test Author')
        self.assertEqual(self.book.level, 'A1')
        self.assertEqual(self.book.book_type, 'ebook')
        self.assertTrue(self.book.is_published)
    
    def test_book_str(self):
        """Test book string representation."""
        self.assertEqual(str(self.book), 'Test Book by Test Author')


class UserMovieProgressModelTest(TestCase):
    """Test UserMovieProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.movie = Movie.objects.create(
            title='Test Movie',
            description='A test movie.',
            year=2023,
            duration_minutes=120,
            level='A1',
            is_published=True
        )
        self.progress = UserMovieProgress.objects.create(
            user=self.user,
            movie=self.movie
        )
    
    def test_progress_creation(self):
        """Test movie progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.movie, self.movie)
        self.assertEqual(self.progress.current_position, 0)
        self.assertFalse(self.progress.is_completed)
    
    def test_update_progress(self):
        """Test progress update."""
        self.progress.update_progress(current_position=3600, watch_time_seconds=1800)
        
        self.assertEqual(self.progress.current_position, 3600)
        self.assertEqual(self.progress.total_watch_time, 1800)
        self.assertGreater(self.progress.percentage_watched, 0)


class UserBookProgressModelTest(TestCase):
    """Test UserBookProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title='Test Book',
            description='A test book.',
            author='Test Author',
            publication_year=2023,
            level='A1',
            book_type='ebook',
            is_published=True
        )
        self.progress = UserBookProgress.objects.create(
            user=self.user,
            book=self.book
        )
    
    def test_progress_creation(self):
        """Test book progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.book, self.book)
        self.assertEqual(self.progress.current_page, 0)
        self.assertFalse(self.progress.is_completed)
    
    def test_update_reading_progress(self):
        """Test reading progress update."""
        self.progress.update_reading_progress(pages_read=10, reading_time_seconds=600)
        
        self.assertEqual(self.progress.current_page, 10)
        self.assertEqual(self.progress.total_reading_time, 600)
        self.assertGreater(self.progress.percentage_read, 0)


class MoviesAPITest(APITestCase):
    """Test movies API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.movie = Movie.objects.create(
            title='Test Movie',
            description='A test movie for learning English.',
            year=2023,
            duration_minutes=120,
            level='A1',
            genres=['comedy'],
            is_published=True
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_movies(self):
        """Test getting movies list."""
        url = '/api/v1/movies/movies/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Movie')
    
    def test_get_movie_detail(self):
        """Test getting movie details."""
        url = f'/api/v1/movies/movies/{self.movie.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Test Movie')
        self.assertIn('subtitles', response.data)
    
    def test_update_movie_progress(self):
        """Test updating movie progress."""
        url = '/api/v1/movies/movies/progress/update/'
        data = {
            'movie_id': self.movie.id,
            'current_position': 1800,
            'watch_time_seconds': 300
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('percentage_watched', response.data)
        self.assertIn('current_position', response.data)
    
    def test_bookmark_movie(self):
        """Test bookmarking a movie."""
        url = f'/api/v1/movies/movies/{self.movie.id}/bookmark/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_bookmarked'])
        
        # Test unbookmarking
        response = self.client.post(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(response.data['is_bookmarked'])
    
    def test_rate_movie(self):
        """Test rating a movie."""
        url = f'/api/v1/movies/movies/{self.movie.id}/rate/'
        data = {'rating': 5}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['rating'], 5)
    
    def test_get_movie_progress(self):
        """Test getting user's movie progress."""
        # Create some progress first
        UserMovieProgress.objects.create(
            user=self.user,
            movie=self.movie,
            percentage_watched=50,
            is_completed=False
        )
        
        url = '/api/v1/movies/movies/progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['percentage_watched'], 50)


class BooksAPITest(APITestCase):
    """Test books API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title='Test Book',
            description='A test book for learning English.',
            author='Test Author',
            publication_year=2023,
            level='A1',
            book_type='ebook',
            genres=['fiction'],
            is_published=True
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_books(self):
        """Test getting books list."""
        url = '/api/v1/movies/books/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Book')
    
    def test_get_book_detail(self):
        """Test getting book details."""
        url = f'/api/v1/movies/books/{self.book.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Test Book')
        self.assertIn('chapters', response.data)
    
    def test_update_book_progress(self):
        """Test updating book progress."""
        url = '/api/v1/movies/books/progress/update/'
        data = {
            'book_id': self.book.id,
            'progress_type': 'reading',
            'current_position': 20,
            'time_seconds': 600
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['progress_type'], 'reading')
        self.assertIn('percentage_read', response.data)
    
    def test_bookmark_book(self):
        """Test bookmarking a book."""
        url = f'/api/v1/movies/books/{self.book.id}/bookmark/'
        response = self.client.post(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_bookmarked'])
        
        # Test unbookmarking
        response = self.client.post(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(response.data['is_bookmarked'])
    
    def test_rate_book(self):
        """Test rating a book."""
        url = f'/api/v1/movies/books/{self.book.id}/rate/'
        data = {'rating': 4}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['rating'], 4)
    
    def test_get_book_progress(self):
        """Test getting user's book progress."""
        # Create some progress first
        UserBookProgress.objects.create(
            user=self.user,
            book=self.book,
            percentage_read=30,
            is_completed=False
        )
        
        url = '/api/v1/movies/books/progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['percentage_read'], 30)
    
    def test_media_library_stats(self):
        """Test media library statistics."""
        url = '/api/v1/movies/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_movies', response.data)
        self.assertIn('total_books', response.data)
        self.assertIn('total_watch_time', response.data)
    
    def test_movie_search(self):
        """Test searching movies."""
        # Create another movie
        Movie.objects.create(
            title='Another Movie',
            description='Different content.',
            year=2022,
            duration_minutes=90,
            level='B1',
            is_published=True
        )
        
        url = '/api/v1/movies/movies/?search=Test'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Test Movie')
    
    def test_book_filter_by_type(self):
        """Test filtering books by type."""
        # Create another book with different type
        Book.objects.create(
            title='Audiobook',
            description='An audiobook.',
            author='Audio Author',
            publication_year=2023,
            level='B1',
            book_type='audiobook',
            is_published=True
        )
        
        url = '/api/v1/movies/books/?type=ebook'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['book_type'], 'ebook')
