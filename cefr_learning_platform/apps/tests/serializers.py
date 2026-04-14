"""
Serializers for test center app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Assessment, Question, UserAssessment, UserAnswer,
    AssessmentAnalytics, StudyRecommendation
)


class AssessmentSerializer(serializers.ModelSerializer):
    """Serializer for assessments."""
    question_count = serializers.SerializerMethodField()
    user_attempts = serializers.SerializerMethodField()
    
    class Meta:
        model = Assessment
        fields = [
            'id', 'title', 'description', 'assessment_type', 'skill',
            'target_level', 'min_level', 'max_level', 'duration_minutes',
            'total_questions', 'passing_score', 'max_attempts', 'total_points',
            'adaptive_mode', 'randomize_questions', 'is_active', 'is_published',
            'created_at', 'question_count', 'user_attempts'
        ]
    
    def get_question_count(self, obj):
        return obj.questions.count()
    
    def get_user_attempts(self, obj):
        if 'request' in self.context:
            user = self.context['request'].user
            return UserAssessment.objects.filter(
                user=user, assessment=obj
            ).count()
        return 0


class QuestionSerializer(serializers.ModelSerializer):
    """Serializer for questions."""
    class Meta:
        model = Question
        fields = [
            'id', 'question_text', 'question_type', 'instructions',
            'passage', 'audio_url', 'image_url', 'options', 'points',
            'difficulty', 'explanation', 'hints', 'order'
        ]


class UserAssessmentSerializer(serializers.ModelSerializer):
    """Serializer for user assessments."""
    assessment = AssessmentSerializer(read_only=True)
    time_remaining = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()
    
    class Meta:
        model = UserAssessment
        fields = [
            'id', 'assessment', 'attempt_number', 'session_id',
            'started_at', 'completed_at', 'time_limit_expires_at',
            'status', 'score', 'percentage', 'passed', 'recommended_level',
            'confidence_score', 'skill_scores', 'section_scores',
            'feedback', 'recommendations', 'time_remaining', 'progress_percentage'
        ]
        read_only_fields = [
            'session_id', 'started_at', 'completed_at', 'score',
            'percentage', 'passed', 'recommended_level', 'confidence_score'
        ]
    
    def get_time_remaining(self, obj):
        if obj.time_limit_expires_at and obj.status == 'in_progress':
            remaining = obj.time_limit_expires_at - timezone.now()
            return max(0, int(remaining.total_seconds()))
        return 0
    
    def get_progress_percentage(self, obj):
        total_questions = obj.assessment.total_questions
        answered_questions = obj.answers.count()
        if total_questions > 0:
            return (answered_questions / total_questions) * 100
        return 0


class UserAnswerSerializer(serializers.ModelSerializer):
    """Serializer for user answers."""
    question = QuestionSerializer(read_only=True)
    
    class Meta:
        model = UserAnswer
        fields = [
            'id', 'question', 'user_answer', 'is_correct', 'points_earned',
            'answered_at', 'time_taken_seconds', 'confidence', 'hints_used'
        ]
        read_only_fields = [
            'is_correct', 'points_earned', 'answered_at'
        ]


class StudyRecommendationSerializer(serializers.ModelSerializer):
    """Serializer for study recommendations."""
    class Meta:
        model = StudyRecommendation
        fields = [
            'id', 'recommendation_type', 'title', 'description', 'priority',
            'target_skill', 'target_level', 'content_url', 'is_completed',
            'completed_at', 'created_at'
        ]


class AssessmentStartSerializer(serializers.Serializer):
    """Serializer for starting an assessment."""
    assessment_id = serializers.IntegerField()
    
    def validate_assessment_id(self, value):
        try:
            Assessment.objects.get(id=value, is_active=True, is_published=True)
        except Assessment.DoesNotExist:
            raise serializers.ValidationError("Assessment not found or not available")
        return value


class AnswerSubmissionSerializer(serializers.Serializer):
    """Serializer for submitting answers."""
    session_id = serializers.UUIDField()
    question_id = serializers.IntegerField()
    answer = serializers.CharField()
    time_taken_seconds = serializers.IntegerField(min_value=0, required=False)
    confidence = serializers.IntegerField(min_value=1, max_value=5, required=False)
    
    def validate_session_id(self, value):
        try:
            UserAssessment.objects.get(session_id=value)
        except UserAssessment.DoesNotExist:
            raise serializers.ValidationError("Invalid session ID")
        return value
    
    def validate_question_id(self, value):
        try:
            Question.objects.get(id=value)
        except Question.DoesNotExist:
            raise serializers.ValidationError("Question not found")
        return value


class AssessmentStatsSerializer(serializers.Serializer):
    """Serializer for assessment statistics."""
    total_assessments = serializers.IntegerField()
    completed_assessments = serializers.IntegerField()
    average_score = serializers.FloatField()
    highest_score = serializers.IntegerField()
    current_level = serializers.CharField()
    recommended_level = serializers.CharField()
    time_spent_minutes = serializers.IntegerField()
    improvement_rate = serializers.FloatField()