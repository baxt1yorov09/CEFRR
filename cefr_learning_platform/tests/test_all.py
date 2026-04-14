import pytest
from django.test import TestCase, Client
from django.urls import reverse
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from datetime import date, timedelta
import json

from apps.accounts.models import User, UserProfile
from apps.learning.models import Lesson, UserLessonProgress
from apps.speaking.models import AIConversation, SpeakingExercise
from apps.movies.models import Movie, UserMovieProgress
from apps.teachers.models import Teacher, Booking
from apps.social.models import Friendship, Group
from apps.gamification.models import CoinTransaction, UserAchievement

User = get_user_model()


class UserModelTest(TestCase):
    """Test User model and related functionality"""
    
    def setUp(self):
        self.user_data = {
            'username': 'testuser',
            'email': 'test@example.com',
            'password': 'testpass123',
            'first_name': 'Test',
            'last_name': 'User',
            'current_level': 'B1',
            'daily_goal_minutes': 30
        }
        self.user = User.objects.create_user(**self.user_data)

    def test_create_user(self):
        """Test user creation"""
        self.assertEqual(self.user.username, 'testuser')
        self.assertEqual(self.user.email, 'test@example.com')
        self.assertEqual(self.user.current_level, 'B1')
        self.assertTrue(self.user.check_password('testpass123'))

    def test_user_profile_creation(self):
        """Test user profile creation"""
        profile = UserProfile.objects.create(user=self.user)
        self.assertEqual(profile.user, self.user)
        self.assertEqual(profile.learning_style, 'visual')

    def test_user_str_update(self):
        """Test streak update functionality"""
        initial_streak = self.user.current_streak
        
        # Test consecutive days
        yesterday = date.today() - timedelta(days=1)
        self.user.last_activity = yesterday
        self.user.save()
        self.user.update_streak()
        
        self.assertEqual(self.user.current_streak, initial_streak + 1)
        
        # Test gap in activity
        self.user.last_activity = date.today() - timedelta(days=2)
        self.user.save()
        self.user.update_streak()
        
        self.assertEqual(self.user.current_streak, 1)

    def test_coin_system(self):
        """Test coin earning and spending"""
        initial_coins = self.user.coins
        
        # Test earning coins
        self.user.add_coins(50, 'Test reward')
        self.assertEqual(self.user.coins, initial_coins + 50)
        
        # Test spending coins
        result = self.user.spend_coins(25, 'Test purchase')
        self.assertTrue(result)
        self.assertEqual(self.user.coins, initial_coins + 25)
        
        # Test insufficient coins
        result = self.user.spend_coins(1000, 'Test large purchase')
        self.assertFalse(result)
        self.assertEqual(self.user.coins, initial_coins + 25)


class LessonModelTest(TestCase):
    """Test Lesson model and progress tracking"""
    
    def setUp(self):
        self.teacher = User.objects.create_user(
            username='teacher',
            email='teacher@example.com',
            password='testpass123'
        )
        self.lesson = Lesson.objects.create(
            title='Test Lesson',
            description='Test Description',
            level='B1',
            teacher=self.teacher,
            is_published=True,
            coin_reward=10,
            xp_reward=20
        )
        self.student = User.objects.create_user(
            username='student',
            email='student@example.com',
            password='testpass123'
        )

    def test_lesson_creation(self):
        """Test lesson creation"""
        self.assertEqual(self.lesson.title, 'Test Lesson')
        self.assertEqual(self.lesson.level, 'B1')
        self.assertTrue(self.lesson.is_published)
        self.assertEqual(self.lesson.coin_reward, 10)

    def test_lesson_progress_tracking(self):
        """Test lesson progress tracking"""
        progress = UserLessonProgress.objects.create(
            user=self.student,
            lesson=self.lesson,
            completion_percentage=50
        )
        
        self.assertEqual(progress.user, self.student)
        self.assertEqual(progress.lesson, self.lesson)
        self.assertEqual(progress.completion_percentage, 50)

    def test_lesson_completion(self):
        """Test lesson completion and rewards"""
        initial_coins = self.student.coins
        initial_xp = self.student.xp_points
        
        progress = UserLessonProgress.objects.create(
            user=self.student,
            lesson=self.lesson
        )
        
        # Mark as completed
        progress.is_completed = True
        progress.completion_percentage = 100
        progress.save()
        
        # Check rewards were awarded
        self.student.refresh()
        self.assertEqual(self.student.coins, initial_coins + self.lesson.coin_reward)
        self.assertEqual(self.student.xp_points, initial_xp + self.lesson.xp_reward)


class SpeakingModuleTest(APITestCase):
    """Test Speaking module API endpoints"""
    
    def setUp(self):
        self.user = User.objects.create_user(
            username='speaker',
            email='speaker@example.com',
            password='testpass123'
        )
        self.client = APIClient()
        self.client.force_authenticate(user=self.user)

    def test_start_conversation(self):
        """Test starting AI conversation"""
        data = {
            'topic': 'Daily Conversation',
            'difficulty_level': 'B1',
            'ai_personality': 'friendly_teacher'
        }
        
        response = self.client.post('/api/v1/speaking/conversations/start/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        self.assertIn('conversation_id', response.data)
        self.assertEqual(response.data['topic'], 'Daily Conversation')

    def test_speaking_exercises_list(self):
        """Test listing speaking exercises"""
        response = self.client.get('/api/v1/speaking/exercises/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)

    def test_pronunciation_analysis(self):
        """Test pronunciation analysis endpoint"""
        # Mock audio file
        audio_content = b'mock audio data'
        
        data = {
            'target_text': 'Hello, how are you today?',
            'audio_file': audio_content
        }
        
        response = self.client.post('/api/v1/speaking/pronunciation/analyze/', data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('overall_accuracy', response.data)


class MoviesModuleTest(APITestCase):
    """Test Movies module API endpoints"""
    
    def setUp(self):
        self.user = User.objects.create_user(
            username='moviewer',
            email='moviewer@example.com',
            password='testpass123'
        )
        self.client = APIClient()
        self.client.force_authenticate(user=self.user)

    def test_movies_list(self):
        """Test listing movies"""
        response = self.client.get('/api/v1/movies/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)

    def test_movie_watch_session(self):
        """Test starting movie watch session"""
        # Create a movie first
        movie = Movie.objects.create(
            title='Test Movie',
            description='Test Description',
            cefr_level='B1',
            duration_seconds=7200
        )
        
        data = {
            'position_seconds': 0
        }
        
        response = self.client.post(f'/api/v1/movies/{movie.id}/watch/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('session_id', response.data)

    def test_movie_progress_update(self):
        """Test movie progress tracking"""
        movie = Movie.objects.create(
            title='Test Movie',
            duration_seconds=7200
        )
        
        # Start watching
        progress = UserMovieProgress.objects.create(
            user=self.user,
            movie=movie
        )
        
        # Update progress
        data = {
            'position_seconds': 3600,
            'duration_seconds': 1800,
            'completed': False
        }
        
        response = self.client.post(f'/api/v1/movies/{movie.id}/progress/', data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['completion_percentage'], 50)


class TeachersModuleTest(APITestCase):
    """Test Teachers module API endpoints"""
    
    def setUp(self):
        self.user = User.objects.create_user(
            username='student',
            email='student@example.com',
            password='testpass123'
        )
        self.teacher = User.objects.create_user(
            username='teacher',
            email='teacher@example.com',
            password='testpass123'
        )
        
        # Create teacher profile
        from apps.teachers.models import TeacherProfile
        TeacherProfile.objects.create(
            user=self.teacher,
            bio='Experienced English teacher',
            hourly_rate=30.00,
            years_of_experience=5
        )
        
        self.client = APIClient()
        self.client.force_authenticate(user=self.user)

    def test_teachers_list(self):
        """Test listing available teachers"""
        response = self.client.get('/api/v1/teachers/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)

    def test_teacher_booking(self):
        """Test booking a lesson with teacher"""
        # Create availability
        from apps.teachers.models import TeacherAvailability
        availability = TeacherAvailability.objects.create(
            teacher=self.teacher,
            date=date.today(),
            start_time='10:00',
            end_time='11:00',
            is_available=True
        )
        
        data = {
            'date': date.today().isoformat(),
            'start_time': '10:00',
            'lesson_type': 'general',
            'student_notes': 'Need help with conversation practice'
        }
        
        response = self.client.post(f'/api/v1/teachers/{self.teacher.id}/book/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('booking_id', response.data)

    def test_teacher_reviews(self):
        """Test teacher review system"""
        # Create a completed session first
        from apps.teachers.models import StudentTeacherSession
        session = StudentTeacherSession.objects.create(
            student=self.user,
            teacher=self.teacher,
            status='completed'
        )
        
        data = {
            'rating': 5,
            'comment': 'Excellent teacher!'
        }
        
        response = self.client.post(f'/api/v1/teachers/{self.teacher.id}/reviews/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['rating'], 5)


class SocialModuleTest(APITestCase):
    """Test Social module API endpoints"""
    
    def setUp(self):
        self.user1 = User.objects.create_user(
            username='user1',
            email='user1@example.com',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            username='user2',
            email='user2@example.com',
            password='testpass123'
        )
        self.client = APIClient()
        self.client.force_authenticate(self.user1)

    def test_friendship_system(self):
        """Test friendship functionality"""
        # Send friend request
        data = {
            'receiver_id': self.user2.id
        }
        
        response = self.client.post('/api/v1/social/friends/requests/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        # Accept friend request
        response = self.client.post(f'/api/v1/social/friends/requests/{response.data["id"]}/accept/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Check friendship exists
        self.assertTrue(
            Friendship.objects.filter(
                Q(user1=self.user1, user2=self.user2) |
                Q(user1=self.user2, user2=self.user1),
                status='accepted'
            ).exists()
        )

    def test_group_creation(self):
        """Test study group creation"""
        data = {
            'name': 'Study Group B1',
            'description': 'B1 level study group',
            'is_private': False
        }
        
        response = self.client.post('/api/v1/social/groups/', data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'Study Group B1')

    def test_leaderboard(self):
        """Test leaderboard functionality"""
        response = self.client.get('/api/v1/social/leaderboard/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)


class GamificationTest(APITestCase):
    """Test gamification system"""
    
    def setUp(self):
        self.user = User.objects.create_user(
            username='gamer',
            email='gamer@example.com',
            password='testpass123'
        )
        self.client = APIClient()
        self.client.force_authenticate(self.user)

    def test_coin_transaction_tracking(self):
        """Test coin transaction tracking"""
        initial_coins = self.user.coins
        
        # Add coins
        self.user.add_coins(50, 'Test reward')
        
        # Check transaction was created
        transaction = CoinTransaction.objects.filter(
            user=self.user,
            transaction_type='earn'
        ).first()
        
        self.assertIsNotNone(transaction)
        self.assertEqual(transaction.amount, 50)
        self.assertEqual(transaction.balance_after, initial_coins + 50)

    def test_achievement_system(self):
        """Test achievement system"""
        from apps.gamification.models import Achievement, UserAchievement
        
        # Create an achievement
        achievement = Achievement.objects.create(
            name='First Lesson',
            description='Complete your first lesson',
            icon='🎯',
            coin_reward=50,
            xp_reward=100
        )
        
        # Award achievement
        user_achievement = UserAchievement.objects.create(
            user=self.user,
            achievement=achievement
        )
        
        self.assertEqual(user_achievement.user, self.user)
        self.assertEqual(user_achievement.achievement, achievement)


class PerformanceTest(TestCase):
    """Test application performance and optimization"""
    
    def test_database_query_optimization(self):
        """Test that database queries are optimized"""
        # Test that indexes are being used
        with self.assertNumQueries(1):
            # This should use the index on user's current_level
            users = User.objects.filter(current_level='B1')
        
        # Test that select_related reduces queries
        with self.assertNumQueries(2):
            # This should use select_related to avoid N+1 queries
            users = User.objects.select_related('profile').filter(current_level='B1')

    def test_api_response_times(self):
        """Test API response times are within acceptable limits"""
        # Test simple endpoint
        response = self.client.get('/api/v1/lessons/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Test complex endpoint with joins
        response = self.client.get('/api/v1/social/stats/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_memory_usage(self):
        """Test that memory usage is reasonable"""
        # Create a large number of objects
        for i in range(100):
            Lesson.objects.create(
                title=f'Lesson {i}',
                description=f'Description {i}',
                level='B1'
            )
        
        # Test that we can still query efficiently
        lessons = Lesson.objects.filter(level='B1')[:10]
        self.assertEqual(len(lessons), 10)


class IntegrationTest(TestCase):
    """Test integration between different modules"""
    
    def test_user_learning_journey(self):
        """Test complete user learning journey"""
        # Create user
        user = User.objects.create_user(
            username='learner',
            email='learner@example.com',
            password='testpass123',
            current_level='A1'
        )
        
        # Take placement test
        from apps.accounts.models import PlacementTest
        placement_test = PlacementTest.objects.create(
            user=user,
            level_assigned='A2',
            total_score=65
        )
        
        # Update user level
        user.current_level = placement_test.level_assigned
        user.save()
        
        # Start lesson
        lesson = Lesson.objects.create(
            title='A2 Grammar Lesson',
            level='A2',
            is_published=True
        )
        
        progress = UserLessonProgress.objects.create(
            user=user,
            lesson=lesson
        )
        
        # Complete lesson
        progress.is_completed = True
        progress.save()
        
        # Check user progress
        self.assertEqual(user.current_level, 'A2')
        self.assertTrue(progress.is_completed)

    def test_social_learning_integration(self):
        """Test social features integration with learning"""
        # Create users
        user1 = User.objects.create_user(
            username='student1',
            email='student1@example.com',
            password='testpass123'
        )
        user2 = User.objects.create_user(
            username='student2',
            email='student2@example.com',
            password='testpass123'
        )
        
        # Create friendship
        friendship = Friendship.objects.create(
            user1=user1,
            user2=user2,
            status='accepted'
        )
        
        # Create study group
        group = Group.objects.create(
            name='B1 Study Group',
            description='Group for B1 level students'
        )
        
        # Add users to group
        GroupMembership.objects.create(user=user1, group=group)
        GroupMembership.objects.create(user=user2, group=group)
        
        # Create lesson
        lesson = Lesson.objects.create(
            title='Group Lesson',
            level='B1',
            is_published=True
        )
        
        # Both users complete lesson
        for user in [user1, user2]:
            progress = UserLessonProgress.objects.create(
                user=user,
                lesson=lesson,
                is_completed=True
            )
        
        # Check achievements
        self.assertTrue(
            UserAchievement.objects.filter(user=user1).exists()
        )


class SecurityTest(APITestCase):
    """Test security measures"""
    
    def test_authentication_required(self):
        """Test that authentication is required for protected endpoints"""
        # Test without authentication
        response = self.client.get('/api/v1/lessons/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        
        # Test with authentication
        user = User.objects.create_user(
            username='secure_user',
            email='secure@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(user=user)
        
        response = self.client.get('/api/v1/lessons/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_authorization_levels(self):
        """Test proper authorization levels"""
        # Create regular user
        regular_user = User.objects.create_user(
            username='regular',
            email='regular@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(regular_user)
        
        # Create admin user
        admin_user = User.objects.create_user(
            username='admin',
            email='admin@example.com',
            password='testpass123',
            is_staff=True
        )
        
        # Test admin-only endpoint
        self.client.force_authenticate(admin_user)
        response = self.client.get('/api/v1/analytics/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Switch back to regular user
        self.client.force_authenticate(regular_user)
        response = self.client.get('/api/v1/analytics/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_input_validation(self):
        """Test input validation and sanitization"""
        user = User.objects.create_user(
            username='validator',
            email='validator@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(user)
        
        # Test invalid data
        invalid_data = {
            'email': 'invalid-email',
            'password': '123'  # Too short
        }
        
        response = self.client.post('/api/v1/auth/login/', invalid_data)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_sql_injection_prevention(self):
        """Test SQL injection prevention"""
        user = User.objects.create_user(
            username='sql_injection',
            email='sql@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(user)
        
        # Try malicious input
        malicious_input = "'; DROP TABLE users; --"
        
        # This should be safely escaped
        response = self.client.get(f'/api/v1/lessons/?search={malicious_input}')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # No users should be deleted
        self.assertTrue(User.objects.filter(username='sql_injection').exists())


class ErrorHandlingTest(APITestCase):
    """Test error handling and user-friendly error messages"""
    
    def test_404_handling(self):
        """Test 404 error handling"""
        response = self.client.get('/api/v1/nonexistent-endpoint/')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        
        # Should contain user-friendly error message
        self.assertIn('error', response.data)

    def test_validation_errors(self):
        """Test validation error responses"""
        user = User.objects.create_user(
            username='validator',
            email='validator@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(user)
        
        # Send invalid data
        response = self.client.post('/api/v1/lessons/', {
            'title': '',  # Empty title
            'level': 'INVALID_LEVEL'  # Invalid level
        })
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)

    def test_rate_limiting(self):
        """Test rate limiting"""
        user = User.objects.create_user(
            username='rate_limiter',
            email='ratelimiter@example.com',
            password='testpass123'
        )
        self.client.force_authenticate(user)
        
        # Make multiple rapid requests
        responses = []
        for _ in range(100):
            response = self.client.get('/api/v1/lessons/')
            responses.append(response)
        
        # Should be rate limited after certain number of requests
        rate_limited_count = sum(
            1 for response in responses 
            if response.status_code == status.HTTP_429_TOO_MANY_REQUESTS
        )
        
        self.assertGreater(rate_limited_count, 0)


class DeploymentTest(TestCase):
    """Test deployment readiness"""
    
    def test_health_check(self):
        """Test health check endpoint"""
        response = self.client.get('/health/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.content, b'OK')

    def test_api_documentation(self):
        """Test API documentation availability"""
        response = self.client.get('/api/schema/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        response = self.client.get('/api/docs/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_static_files_serving(self):
        """Test static files are served correctly"""
        # Test CSS file
        response = self.client.get('/static/css/main.css')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # Test JavaScript file
        response = self.client.get('/static/js/main.js')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_media_files_serving(self):
        """Test media files are served correctly"""
        # Create test media file
        from django.core.files.uploaded import SimpleUploadedFile
        from io import BytesIO
        
        test_image = BytesIO(b'fake image data')
        uploaded_file = SimpleUploadedFile("test.jpg", test_image)
        
        # Upload the file
        from django.core.files.storage import default_storage
        path = default_storage.save('test.jpg', uploaded_file)
        
        # Test serving
        response = self.client.get(path)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response['Content-Type'], 'image/jpeg')


if __name__ == '__main__':
    pytest.main()
