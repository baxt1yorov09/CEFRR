"""
Tests for books and audiobooks library.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Book, ReadingProgress, BookNote, BookRating, Bookmark, VocabularyWord,
    ReadingChallenge, UserChallengeProgress, BookClub, DiscussionThread,
    DiscussionMessage, ReadingSession, Recommendation
)

User = get_user_model()


class BookModelTest(TestCase):
    """Test Book model."""
    
    def setUp(self):
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            description="A test book",
            level="B1",
            genre="fiction",
            pages=200,
            word_count=50000,
            reading_time=120
        )
    
    def test_book_creation(self):
        """Test book creation."""
        self.assertEqual(self.book.title, "Test Book")
        self.assertEqual(self.book.author, "Test Author")
        self.assertEqual(self.book.level, "B1")
        self.assertEqual(self.book.genre, "fiction")
        self.assertTrue(self.book.is_active)
    
    def test_get_level_display(self):
        """Test level display."""
        self.assertEqual(self.book.get_level_display(), "B1 Intermediate")
    
    def test_get_genre_display(self):
        """Test genre display."""
        self.assertEqual(self.book.get_genre_display(), "Fiction")
    
    def test_get_audio_duration_display(self):
        """Test audio duration display."""
        self.book.audio_duration = 7200  # 2 hours
        self.book.save()
        self.assertEqual(self.book.get_audio_duration_display(), "2h 0m")
        
        self.book.audio_duration = 1800  # 30 minutes
        self.book.save()
        self.assertEqual(self.book.get_audio_duration_display(), "30m")


class ReadingProgressModelTest(TestCase):
    """Test ReadingProgress model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            level="B1",
            pages=200
        )
        self.progress = ReadingProgress.objects.create(
            user=self.user,
            book=self.book,
            current_page=50
        )
    
    def test_progress_creation(self):
        """Test progress creation."""
        self.assertEqual(self.progress.user, self.user)
        self.assertEqual(self.progress.book, self.book)
        self.assertEqual(self.progress.current_page, 50)
        self.assertFalse(self.progress.completed)
    
    def test_update_progress(self):
        """Test progress update."""
        self.progress.current_page = 200
        self.progress.update_progress()
        
        self.progress.refresh_from_db()
        self.assertEqual(self.progress.progress_percentage, 100.0)
        self.assertTrue(self.progress.completed)
        self.assertIsNotNone(self.progress.completed_at)
    
    def test_add_reading_time(self):
        """Test adding reading time."""
        initial_time = self.progress.time_spent
        self.progress.add_reading_time(30)
        
        self.progress.refresh_from_db()
        self.assertEqual(self.progress.time_spent, initial_time + 30)


class BookNoteModelTest(TestCase):
    """Test BookNote model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            level="B1"
        )
        self.note = BookNote.objects.create(
            user=self.user,
            book=self.book,
            page=50,
            note_text="Interesting passage",
            highlight_color="yellow"
        )
    
    def test_note_creation(self):
        """Test note creation."""
        self.assertEqual(self.note.user, self.user)
        self.assertEqual(self.note.book, self.book)
        self.assertEqual(self.note.page, 50)
        self.assertEqual(self.note.highlight_color, "yellow")
        self.assertFalse(self.note.is_public)


class BookRatingModelTest(TestCase):
    """Test BookRating model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            level="B1"
        )
        self.rating = BookRating.objects.create(
            user=self.user,
            book=self.book,
            rating=4,
            review="Great book!"
        )
    
    def test_rating_creation(self):
        """Test rating creation."""
        self.assertEqual(self.rating.user, self.user)
        self.assertEqual(self.rating.book, self.book)
        self.assertEqual(self.rating.rating, 4)
        self.assertEqual(self.rating.review, "Great book!")


class VocabularyWordModelTest(TestCase):
    """Test VocabularyWord model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            level="B1"
        )
        self.vocabulary = VocabularyWord.objects.create(
            user=self.user,
            book=self.book,
            word="particular",
            definition="Specific",
            page=50,
            mastery_level=0.5
        )
    
    def test_vocabulary_creation(self):
        """Test vocabulary creation."""
        self.assertEqual(self.vocabulary.user, self.user)
        self.assertEqual(self.vocabulary.book, self.book)
        self.assertEqual(self.vocabulary.word, "particular")
        self.assertEqual(self.vocabulary.mastery_level, 0.5)
    
    def test_increment_mastery(self):
        """Test mastery increment."""
        initial_mastery = self.vocabulary.mastery_level
        initial_count = self.vocabulary.review_count
        
        self.vocabulary.increment_mastery(0.1)
        
        self.vocabulary.refresh_from_db()
        self.assertEqual(self.vocabulary.mastery_level, initial_mastery + 0.1)
        self.assertEqual(self.vocabulary.review_count, initial_count + 1)
        self.assertIsNotNone(self.vocabulary.last_reviewed)


class BookClubModelTest(TestCase):
    """Test BookClub model."""
    
    def setUp(self):
        self.owner = User.objects.create_user(
            email='owner@example.com',
            username='owner',
            password='testpass123'
        )
        self.member = User.objects.create_user(
            email='member@example.com',
            username='member',
            password='testpass123'
        )
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            level="B1"
        )
        self.club = BookClub.objects.create(
            name="Test Club",
            description="A test book club",
            level="B1",
            owner=self.owner,
            current_book=self.book
        )
    
    def test_club_creation(self):
        """Test club creation."""
        self.assertEqual(self.club.name, "Test Club")
        self.assertEqual(self.club.level, "B1")
        self.assertEqual(self.club.owner, self.owner)
        self.assertEqual(self.club.current_book, self.book)
        self.assertTrue(self.club.is_active)
    
    def test_get_member_count(self):
        """Test getting member count."""
        self.assertEqual(self.club.get_member_count(), 0)
        
        self.club.members.add(self.member)
        self.assertEqual(self.club.get_member_count(), 1)
    
    def test_add_member(self):
        """Test adding member."""
        result = self.club.add_member(self.member)
        self.assertTrue(result)
        self.assertIn(self.member, self.club.members.all())
        
        # Test full club
        self.club.max_members = 1
        self.club.save()
        
        new_member = User.objects.create_user(
            email='new@example.com',
            username='new',
            password='testpass123'
        )
        
        result = self.club.add_member(new_member)
        self.assertFalse(result)


class BooksAPITest(APITestCase):
    """Test books API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            description="A test book",
            level="B1",
            genre="fiction",
            pages=200
        )
    
    def test_get_books(self):
        """Test getting books list."""
        url = '/api/v1/books/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Test Book")
    
    def test_get_book_detail(self):
        """Test getting book detail."""
        url = f'/api/v1/books/{self.book.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], "Test Book")
        self.assertEqual(response.data['author'], "Test Author")
    
    def test_book_search(self):
        """Test book search."""
        url = '/api/v1/books/search/?query=Test'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['books']), 1)
        self.assertEqual(response.data['books'][0]['title'], "Test Book")
    
    def test_get_reading_progress(self):
        """Test getting reading progress."""
        url = f'/api/v1/books/{self.book.id}/progress/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['book'], self.book.id)
        self.assertEqual(response.data['current_page'], 1)
    
    def test_update_reading_progress(self):
        """Test updating reading progress."""
        url = f'/api/v1/books/{self.book.id}/progress/'
        data = {
            'current_page': 50,
            'time_spent': 30
        }
        response = self.client.patch(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['current_page'], 50)
        self.assertEqual(response.data['time_spent'], 30)
    
    def test_create_book_note(self):
        """Test creating book note."""
        url = f'/api/v1/books/{self.book.id}/notes/'
        data = {
            'page': 50,
            'note_text': 'Interesting passage',
            'highlight_color': 'yellow'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['page'], 50)
        self.assertEqual(response.data['note_text'], 'Interesting passage')
    
    def test_rate_book(self):
        """Test rating book."""
        url = f'/api/v1/books/{self.book.id}/rating/'
        data = {
            'rating': 4,
            'review': 'Great book!'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['rating'], 4)
    
    def test_create_bookmark(self):
        """Test creating bookmark."""
        url = f'/api/v1/books/{self.book.id}/bookmarks/'
        data = {
            'page': 50,
            'note': 'Important page'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['page'], 50)
        self.assertEqual(response.data['note'], 'Important page')
    
    def test_get_vocabulary(self):
        """Test getting vocabulary."""
        # Create vocabulary first
        VocabularyWord.objects.create(
            user=self.user,
            book=self.book,
            word="test",
            definition="A test",
            page=50
        )
        
        url = f'/api/v1/books/{self.book.id}/vocabulary/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['word'], "test")
    
    def test_review_vocabulary(self):
        """Test reviewing vocabulary."""
        vocabulary = VocabularyWord.objects.create(
            user=self.user,
            book=self.book,
            word="test",
            definition="A test",
            page=50
        )
        
        url = f'/api/v1/books/vocabulary/{vocabulary.id}/review/'
        data = {
            'mastery_score': 0.8,
            'is_learned': False
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['mastery_score'], 0.8)
    
    def test_reading_stats(self):
        """Test reading statistics."""
        url = '/api/v1/books/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_books_read', response.data)
        self.assertIn('total_pages_read', response.data)
        self.assertIn('current_streak_days', response.data)
    
    def test_reading_challenges(self):
        """Test reading challenges."""
        # Create challenge first
        ReadingChallenge.objects.create(
            title="Monthly Challenge",
            description="Read 3 books",
            challenge_type="monthly",
            target_books=3,
            is_active=True
        )
        
        url = '/api/v1/books/challenges/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Monthly Challenge")
    
    def test_join_challenge(self):
        """Test joining challenge."""
        challenge = ReadingChallenge.objects.create(
            title="Monthly Challenge",
            description="Read 3 books",
            challenge_type="monthly",
            target_books=3,
            is_active=True
        )
        
        url = '/api/v1/books/challenges/join/'
        data = {'challenge_id': challenge.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'in_progress')
    
    def test_book_clubs(self):
        """Test book clubs."""
        # Create club first
        BookClub.objects.create(
            name="Test Club",
            description="A test club",
            level="B1",
            owner=self.user,
            is_public=True
        )
        
        url = '/api/v1/books/clubs/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], "Test Club")
    
    def test_join_book_club(self):
        """Test joining book club."""
        owner = User.objects.create_user(
            email='owner@example.com',
            username='owner',
            password='testpass123'
        )
        
        club = BookClub.objects.create(
            name="Test Club",
            description="A test club",
            level="B1",
            owner=owner,
            is_public=True
        )
        
        url = '/api/v1/books/clubs/join/'
        data = {'club_id': club.id}
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['member_count'], 1)
    
    def test_recommendations(self):
        """Test recommendations."""
        # Create recommendation first
        Recommendation.objects.create(
            user=self.user,
            book=self.book,
            reason="Based on your interests",
            score=0.8
        )
        
        url = '/api/v1/books/recommendations/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['reason'], "Based on your interests")
    
    def test_recommendation_feedback(self):
        """Test recommendation feedback."""
        recommendation = Recommendation.objects.create(
            user=self.user,
            book=self.book,
            reason="Based on your interests",
            score=0.8
        )
        
        url = '/api/v1/books/recommendations/feedback/'
        data = {
            'recommendation_id': recommendation.id,
            'is_viewed': True,
            'is_dismissed': False
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        recommendation.refresh_from_db()
        self.assertTrue(recommendation.is_viewed)
        self.assertFalse(recommendation.is_dismissed)
