"""
Admin configuration for tests app.
"""
from django.contrib import admin
from .models import (
    Assessment, Question, UserAssessment, UserAnswer,
    AssessmentAnalytics, StudyRecommendation
)


@admin.register(Assessment)
class AssessmentAdmin(admin.ModelAdmin):
    """Assessment admin."""
    list_display = ['title', 'assessment_type', 'skill', 'target_level', 'duration_minutes', 'is_active', 'is_published']
    list_filter = ['assessment_type', 'skill', 'target_level', 'is_active', 'is_published']
    search_fields = ['title', 'description']
    list_editable = ['is_active', 'is_published']


@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    """Question admin."""
    list_display = ['assessment', 'question_type', 'points', 'difficulty', 'order']
    list_filter = ['question_type', 'difficulty', 'assessment__skill']
    search_fields = ['question_text', 'assessment__title']
    raw_id_fields = ['assessment']


@admin.register(UserAssessment)
class UserAssessmentAdmin(admin.ModelAdmin):
    """User Assessment admin."""
    list_display = ['user', 'assessment', 'attempt_number', 'status', 'percentage', 'passed', 'started_at']
    list_filter = ['status', 'passed', 'assessment__assessment_type', 'started_at']
    search_fields = ['user__email', 'assessment__title']
    raw_id_fields = ['user', 'assessment']
    date_hierarchy = 'started_at'


@admin.register(UserAnswer)
class UserAnswerAdmin(admin.ModelAdmin):
    """User Answer admin."""
    list_display = ['user_assessment', 'question', 'is_correct', 'points_earned', 'answered_at']
    list_filter = ['is_correct', 'answered_at']
    search_fields = ['user_assessment__user__email', 'question__question_text']
    raw_id_fields = ['user_assessment', 'question']
    date_hierarchy = 'answered_at'


@admin.register(AssessmentAnalytics)
class AssessmentAnalyticsAdmin(admin.ModelAdmin):
    """Assessment Analytics admin."""
    list_display = ['assessment', 'date', 'total_attempts', 'completed_attempts', 'average_score']
    list_filter = ['date', 'assessment__assessment_type']
    search_fields = ['assessment__title']
    raw_id_fields = ['assessment']
    date_hierarchy = 'date'


@admin.register(StudyRecommendation)
class StudyRecommendationAdmin(admin.ModelAdmin):
    """Study Recommendation admin."""
    list_display = ['user', 'recommendation_type', 'title', 'priority', 'is_completed', 'created_at']
    list_filter = ['recommendation_type', 'priority', 'is_completed']
    search_fields = ['user__email', 'title']
    raw_id_fields = ['user', 'user_assessment']
    date_hierarchy = 'created_at'