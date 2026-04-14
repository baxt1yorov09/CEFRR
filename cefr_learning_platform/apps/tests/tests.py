"""
Tests for tests app.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Assessment, Question, UserAssessment, UserAnswer

User = get_user_model()


class AssessmentModelTest(TestCase):
    """Test Assessment model."""
    
    def setUp(self):
        self.assessment = Assessment.objects.create(
            title='Test Assessment',
            description='A test assessment for CEFR evaluation.',
            assessment_type='placement',
            skill='comprehensive',
            target_level='B1',
            duration_minutes=60,
            total_points=100,
            passing_score=70,
            is_published=True
        )
    
    def test_assessment_creation(self):
        """Test assessment creation."""
        self.assertEqual(self.assessment.title, 'Test Assessment')
        self.assertEqual(self.assessment.assessment_type, 'placement')
        self.assertEqual(self.assessment.skill, 'comprehensive')
        self.assertTrue(self.assessment.is_published)
    
    def test_assessment_str(self):
        """Test assessment string representation."""
        self.assertEqual(str(self.assessment), 'Test Assessment')


class QuestionModelTest(TestCase):
    """Test Question model."""
    
    def setUp(self):
        self.assessment = Assessment.objects.create(
            title='Test Assessment',
            description='A test assessment.',
            assessment_type='placement',
            skill='comprehensive',
            is_published=True
        )
        self.question = Question.objects.create(
            assessment=self.assessment,
            question_text='What is your name?',
            question_type='short_answer',
            correct_answer='John',
            points=5
        )
    
    def test_question_creation(self):
        """Test question creation."""
        self.assertEqual(self.question.assessment, self.assessment)
        self.assertEqual(self.question.question_text, 'What is your name?')
        self.assertEqual(self.question.question_type, 'short_answer')
        self.assertEqual(self.question.points, 5)
    
    def test_question_str(self):
        """Test question string representation."""
        self.assertEqual(str(self.question), f"{self.assessment.title} - Q0")


class UserAssessmentModelTest(TestCase):
    """Test UserAssessment model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.assessment = Assessment.objects.create(
            title='Test Assessment',
            description='A test assessment.',
            assessment_type='placement',
            skill='comprehensive',
            is_published=True
        )
        self.user_assessment = UserAssessment.objects.create(
            user=self.user,
            assessment=self.assessment,
            status='in_progress'
        )
    
    def test_user_assessment_creation(self):
        """Test user assessment creation."""
        self.assertEqual(self.user_assessment.user, self.user)
        self.assertEqual(self.user_assessment.assessment, self.assessment)
        self.assertEqual(self.user_assessment.status, 'in_progress')
        self.assertEqual(self.user_assessment.attempt_number, 1)
    
    def test_user_assessment_str(self):
        """Test user assessment string representation."""
        self.assertEqual(str(self.user_assessment), f"{self.user.email} - {self.assessment.title} (Attempt 1)")


class TestsAPITest(APITestCase):
    """Test tests API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123'
        )
        self.assessment = Assessment.objects.create(
            title='Test Assessment',
            description='A test assessment for CEFR evaluation.',
            assessment_type='placement',
            skill='comprehensive',
            target_level='B1',
            duration_minutes=60,
            total_points=100,
            passing_score=70,
            is_published=True
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_assessments(self):
        """Test getting assessments list."""
        url = '/api/v1/tests/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)