"""
Tests for teachers app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Teacher, TeacherAvailability, Lesson, LessonPackage,
    TeacherReview, AITeacher, AITeacherSession
)

User = get_user_model()


class TeacherModelTest(TestCase):
    """Test Teacher model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='teacher@example.com',
            username='teacher',
            password='testpass123'
        )
        self.teacher = Teacher.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            country='United States',
            is_native=True,
            bio='Experienced English teacher',
            hourly_rate=15.00,
            is_approved=True,
            is_active=True
        )
    
    def test_teacher_creation(self):
        """Test teacher creation."""
        self.assertEqual(self.teacher.user, self.user)
        self.assertEqual(self.teacher.first_name, 'John')
        self.assertEqual(self.teacher.last_name, 'Doe')
        self.assertTrue(self.teacher.is_native)
        self.assertTrue(self.teacher.is_approved)
    
    def test_teacher_str(self):
        """Test teacher string representation."""
        self.assertEqual(str(self.teacher), 'John Doe')
    
    def test_full_name_property(self):
        """Test full name property."""
        self.assertEqual(self.teacher.full_name, 'John Doe')
    
    def test_display_name_property(self):
        """Test display name property."""
        self.assertEqual(self.teacher.display_name, 'John D.')


class TeacherAvailabilityModelTest(TestCase):
    """Test TeacherAvailability model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='teacher@example.com',
            username='teacher',
            password='testpass123'
        )
        self.teacher = Teacher.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            country='United States',
            is_approved=True
        )
        self.availability = TeacherAvailability.objects.create(
            teacher=self.teacher,
            day_of_week=0,  # Monday
            start_time='09:00',
            end_time='17:00'
        )
    
    def test_availability_creation(self):
        """Test availability creation."""
        self.assertEqual(self.availability.teacher, self.teacher)
        self.assertEqual(self.availability.day_of_week, 0)
        self.assertEqual(str(self.availability.start_time), '09:00:00')
        self.assertEqual(str(self.availability.end_time), '17:00:00')
    
    def test_availability_str(self):
        """Test availability string representation."""
        self.assertEqual(str(self.availability), 'John Doe - Monday 09:00:00-17:00:00')


class LessonModelTest(TestCase):
    """Test Lesson model."""
    
    def setUp(self):
        self.student_user = User.objects.create_user(
            email='student@example.com',
            username='student',
            password='testpass123'
        )
        self.teacher_user = User.objects.create_user(
            email='teacher@example.com',
            username='teacher',
            password='testpass123'
        )
        self.teacher = Teacher.objects.create(
            user=self.teacher_user,
            first_name='John',
            last_name='Doe',
            country='United States',
            is_approved=True
        )
        self.lesson = Lesson.objects.create(
            student=self.student_user,
            teacher=self.teacher,
            scheduled_time=timezone.now() + timezone.timedelta(days=1),
            duration_minutes=60,
            price_coins=150
        )
    
    def test_lesson_creation(self):
        """Test lesson creation."""
        self.assertEqual(self.lesson.student, self.student_user)
        self.assertEqual(self.lesson.teacher, self.teacher)
        self.assertEqual(self.lesson.duration_minutes, 60)
        self.assertEqual(self.lesson.price_coins, 150)
    
    def test_lesson_str(self):
        """Test lesson string representation."""
        self.assertEqual(str(self.lesson), f"{self.student_user.email} - {self.teacher.full_name} - {self.lesson.scheduled_time}")
    
    def test_is_upcoming_property(self):
        """Test is_upcoming property."""
        self.assertTrue(self.lesson.is_upcoming)
        
        # Test completed lesson
        self.lesson.status = 'completed'
        self.lesson.save()
        self.assertFalse(self.lesson.is_upcoming)
    
    def test_can_be_cancelled_property(self):
        """Test can_be_cancelled property."""
        # Future lesson should be cancellable
        self.assertTrue(self.lesson.can_be_cancelled)
        
        # Lesson less than 24 hours away should not be cancellable
        self.lesson.scheduled_time = timezone.now() + timezone.timedelta(hours=12)
        self.lesson.save()
        self.assertFalse(self.lesson.can_be_cancelled)


class TeacherReviewModelTest(TestCase):
    """Test TeacherReview model."""
    
    def setUp(self):
        self.student_user = User.objects.create_user(
            email='student@example.com',
            username='student',
            password='testpass123'
        )
        self.teacher_user = User.objects.create_user(
            email='teacher@example.com',
            username='teacher',
            password='testpass123'
        )
        self.teacher = Teacher.objects.create(
            user=self.teacher_user,
            first_name='John',
            last_name='Doe',
            country='United States',
            is_approved=True
        )
        self.lesson = Lesson.objects.create(
            student=self.student_user,
            teacher=self.teacher,
            scheduled_time=timezone.now() - timezone.timedelta(days=1),
            status='completed'
        )
        self.review = TeacherReview.objects.create(
            teacher=self.teacher,
            student=self.student_user,
            lesson=self.lesson,
            rating=5,
            comment='Excellent teacher!'
        )
    
    def test_review_creation(self):
        """Test review creation."""
        self.assertEqual(self.review.teacher, self.teacher)
        self.assertEqual(self.review.student, self.student_user)
        self.assertEqual(self.review.lesson, self.lesson)
        self.assertEqual(self.review.rating, 5)
        self.assertEqual(self.review.comment, 'Excellent teacher!')
    
    def test_review_str(self):
        """Test review string representation."""
        self.assertEqual(str(self.review), f"{self.student_user.email} - {self.teacher.full_name} - 5 stars")


class AITeacherModelTest(TestCase):
    """Test AITeacher model."""
    
    def setUp(self):
        self.ai_teacher = AITeacher.objects.create(
            name='Grammar Master',
            ai_type='grammar',
            description='Expert in grammar teaching',
            price_coins=20
        )
    
    def test_ai_teacher_creation(self):
        """Test AI teacher creation."""
        self.assertEqual(self.ai_teacher.name, 'Grammar Master')
        self.assertEqual(self.ai_teacher.ai_type, 'grammar')
        self.assertEqual(self.ai_teacher.price_coins, 20)
        self.assertTrue(self.ai_teacher.is_active)
    
    def test_ai_teacher_str(self):
        """Test AI teacher string representation."""
        self.assertEqual(str(self.ai_teacher), 'Grammar Master (Grammar Master)')


class TeachersAPITest(APITestCase):
    """Test teachers API endpoints."""
    
    def setUp(self):
        self.student_user = User.objects.create_user(
            email='student@example.com',
            username='student',
            password='testpass123'
        )
        self.teacher_user = User.objects.create_user(
            email='teacher@example.com',
            username='teacher',
            password='testpass123'
        )
        self.teacher = Teacher.objects.create(
            user=self.teacher_user,
            first_name='John',
            last_name='Doe',
            country='United States',
            is_native=True,
            bio='Experienced English teacher',
            hourly_rate=15.00,
            is_approved=True,
            is_active=True
        )
        refresh = RefreshToken.for_user(self.student_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_teachers(self):
        """Test getting teachers list."""
        url = '/api/v1/teachers/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['first_name'], 'John')
    
    def test_get_teacher_detail(self):
        """Test getting teacher details."""
        url = f'/api/v1/teachers/{self.teacher.id}/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['first_name'], 'John')
        self.assertEqual(response.data['last_name'], 'Doe')
    
    def test_create_lesson(self):
        """Test creating a lesson."""
        url = '/api/v1/teachers/lessons/create/'
        data = {
            'teacher': self.teacher.id,
            'scheduled_time': (timezone.now() + timezone.timedelta(days=2)).isoformat(),
            'duration_minutes': 60,
            'lesson_type': 'regular',
            'focus_areas': ['Grammar', 'Speaking']
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['teacher'], self.teacher.id)
        self.assertEqual(response.data['status'], 'scheduled')
    
    def test_get_lessons(self):
        """Test getting user's lessons."""
        # Create a lesson first
        Lesson.objects.create(
            student=self.student_user,
            teacher=self.teacher,
            scheduled_time=timezone.now() + timezone.timedelta(days=1),
            duration_minutes=60,
            price_coins=150
        )
        
        url = '/api/v1/teachers/lessons/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_check_availability(self):
        """Test checking teacher availability."""
        # Create availability
        TeacherAvailability.objects.create(
            teacher=self.teacher,
            day_of_week=0,  # Monday
            start_time='09:00',
            end_time='17:00'
        )
        
        url = '/api/v1/teachers/check-availability/'
        data = {
            'teacher_id': self.teacher.id,
            'date': (timezone.now() + timezone.timedelta(days=7)).date().isoformat(),
            'duration_minutes': 60
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('available', response.data)
    
    def test_get_ai_teachers(self):
        """Test getting AI teachers list."""
        # Create AI teacher
        AITeacher.objects.create(
            name='Grammar Master',
            ai_type='grammar',
            description='Expert in grammar teaching',
            price_coins=20
        )
        
        url = '/api/v1/teachers/ai/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Grammar Master')
    
    def test_start_ai_session(self):
        """Test starting AI teacher session."""
        # Create AI teacher
        ai_teacher = AITeacher.objects.create(
            name='Grammar Master',
            ai_type='grammar',
            description='Expert in grammar teaching',
            price_coins=20
        )
        
        # Add coins to user
        self.student_user.coins = 100
        self.student_user.save()
        
        url = f'/api/v1/teachers/ai/{ai_teacher.id}/start/'
        data = {
            'topic': 'Present Perfect Tense',
            'focus_areas': ['Grammar']
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('session', response.data)
    
    def test_teacher_stats(self):
        """Test teacher statistics endpoint."""
        # Authenticate as teacher
        refresh = RefreshToken.for_user(self.teacher_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        url = '/api/v1/teachers/stats/teacher/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_earnings', response.data)
        self.assertIn('total_lessons', response.data)
    
    def test_student_teacher_stats(self):
        """Test student teacher statistics endpoint."""
        url = '/api/v1/teachers/stats/student/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_lessons', response.data)
        self.assertIn('total_hours', response.data)
