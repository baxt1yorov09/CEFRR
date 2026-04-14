"""
Serializers for writing practice module.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    WritingPrompt, WritingTemplate, WritingAttempt, GrammarCorrection,
    WritingReview, WritingProgress, WritingChallenge, UserChallengeProgress,
    WritingVocabulary, WritingFeedback, WritingStreak
)
from django.contrib.auth import get_user_model

User = get_user_model()


class WritingPromptSerializer(serializers.ModelSerializer):
    """Serializer for writing prompts."""
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    type_display = serializers.CharField(source='get_prompt_type_display', read_only=True)
    average_score = serializers.FloatField(read_only=True)
    
    class Meta:
        model = WritingPrompt
        fields = [
            'id', 'title', 'description', 'instructions', 'level', 'level_display',
            'prompt_type', 'type_display', 'min_words', 'max_words',
            'time_limit_minutes', 'example_text', 'useful_phrases',
            'vocabulary_suggestions', 'usage_count', 'average_score',
            'attempts_count', 'is_active', 'is_featured',
            'created_at', 'updated_at'
        ]


class WritingTemplateSerializer(serializers.ModelSerializer):
    """Serializer for writing templates."""
    template_type_display = serializers.CharField(source='get_template_type_display', read_only=True)
    level_display = serializers.CharField(source='get_level_display', read_only=True)
    
    class Meta:
        model = WritingTemplate
        fields = [
            'id', 'title', 'description', 'template_type', 'template_type_display',
            'structure', 'word_distribution', 'introduction_guide',
            'body_guide', 'conclusion_guide', 'transition_phrases',
            'linking_words', 'vocabulary_suggestions', 'level',
            'level_display', 'usage_count', 'is_active',
            'created_at', 'updated_at'
        ]


class WritingAttemptSerializer(serializers.ModelSerializer):
    """Serializer for writing attempts."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    prompt_title = serializers.CharField(source='prompt.title', read_only=True)
    prompt_level = serializers.CharField(source='prompt.level', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = WritingAttempt
        fields = [
            'id', 'user', 'user_email', 'prompt', 'prompt_title', 'prompt_level',
            'title', 'content', 'word_count', 'time_taken_minutes',
            'overall_score', 'task_response_score', 'coherence_score',
            'vocabulary_score', 'grammar_score', 'strengths', 'weaknesses',
            'suggestions', 'detailed_feedback', 'status', 'status_display',
            'started_at', 'submitted_at', 'reviewed_at', 'updated_at'
        ]
        read_only_fields = ['user', 'prompt', 'word_count', 'started_at', 'submitted_at', 'reviewed_at']


class GrammarCorrectionSerializer(serializers.ModelSerializer):
    """Serializer for grammar corrections."""
    error_type_display = serializers.CharField(source='get_error_type_display', read_only=True)
    severity_display = serializers.CharField(source='get_severity_display', read_only=True)
    
    class Meta:
        model = GrammarCorrection
        fields = [
            'id', 'attempt', 'error_type', 'error_type_display', 'severity',
            'severity_display', 'original_text', 'corrected_text',
            'explanation', 'start_position', 'end_position',
            'is_learned', 'review_count', 'last_reviewed', 'created_at'
        ]
        read_only_fields = ['attempt', 'created_at']


class WritingReviewSerializer(serializers.ModelSerializer):
    """Serializer for writing reviews."""
    reviewer_email = serializers.CharField(source='reviewer.email', read_only=True)
    attempt_title = serializers.CharField(source='attempt.prompt.title', read_only=True)
    rating_display = serializers.CharField(source='get_rating_display', read_only=True)
    
    class Meta:
        model = WritingReview
        fields = [
            'id', 'reviewer', 'reviewer_email', 'attempt', 'attempt_title',
            'rating', 'rating_display', 'feedback', 'structure_feedback',
            'content_feedback', 'grammar_feedback', 'vocabulary_feedback',
            'suggestions', 'is_helpful', 'is_reported',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['reviewer', 'attempt', 'created_at']


class WritingProgressSerializer(serializers.ModelSerializer):
    """Serializer for writing progress."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    current_level_display = serializers.CharField(source='get_current_level_display', read_only=True)
    
    class Meta:
        model = WritingProgress
        fields = [
            'id', 'user', 'user_email', 'total_attempts', 'completed_attempts',
            'total_words_written', 'average_word_count', 'average_score',
            'average_grammar_score', 'average_vocabulary_score',
            'current_streak_days', 'longest_streak_days', 'last_writing_date',
            'current_level', 'current_level_display', 'level_progress',
            'grammar_skill', 'vocabulary_skill', 'coherence_skill',
            'task_response_skill', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class WritingChallengeSerializer(serializers.ModelSerializer):
    """Serializer for writing challenges."""
    challenge_type_display = serializers.CharField(source='get_challenge_type_display', read_only=True)
    participants_count = serializers.SerializerMethodField()
    
    class Meta:
        model = WritingChallenge
        fields = [
            'id', 'title', 'description', 'challenge_type', 'challenge_type_display',
            'target_attempts', 'target_words', 'target_score', 'target_days',
            'coins_reward', 'badge_name', 'is_active', 'start_date',
            'end_date', 'participants_count', 'created_at'
        ]
    
    def get_participants_count(self, obj):
        """Get number of participants."""
        return UserChallengeProgress.objects.filter(challenge=obj).count()


class UserChallengeProgressSerializer(serializers.ModelSerializer):
    """Serializer for user challenge progress."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    challenge_title = serializers.CharField(source='challenge.title', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = UserChallengeProgress
        fields = [
            'id', 'user', 'user_email', 'challenge', 'challenge_title',
            'status', 'status_display', 'attempts_completed', 'words_written',
            'average_score', 'days_completed', 'progress_percentage',
            'completed_at', 'started_at', 'updated_at'
        ]
        read_only_fields = ['user', 'challenge', 'completed_at', 'updated_at']


class WritingVocabularySerializer(serializers.ModelSerializer):
    """Serializer for writing vocabulary."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    source_type_display = serializers.CharField(source='get_source_type_display', read_only=True)
    
    class Meta:
        model = WritingVocabulary
        fields = [
            'id', 'user', 'user_email', 'source_type', 'source_type_display',
            'source_id', 'word', 'definition', 'pronunciation',
            'example_sentence', 'context', 'usage_frequency',
            'mastery_level', 'review_count', 'last_reviewed', 'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class WritingFeedbackSerializer(serializers.ModelSerializer):
    """Serializer for writing feedback."""
    attempt_title = serializers.CharField(source='attempt.prompt.title', read_only=True)
    
    class Meta:
        model = WritingFeedback
        fields = [
            'id', 'attempt', 'attempt_title', 'readability_score',
            'complexity_score', 'fluency_score', 'sentence_analysis',
            'vocabulary_analysis', 'grammar_analysis', 'structure_analysis',
            'recommended_improvements', 'suggested_vocabulary',
            'structure_suggestions', 'recommended_resources',
            'practice_exercises', 'generated_at'
        ]
        read_only_fields = ['attempt', 'generated_at']


class WritingStreakSerializer(serializers.ModelSerializer):
    """Serializer for writing streaks."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = WritingStreak
        fields = [
            'id', 'user', 'user_email', 'date', 'words_written',
            'attempts_made', 'time_spent_minutes', 'goal_met',
            'bonus_earned', 'created_at'
        ]
        read_only_fields = ['user', 'created_at']


class CreateWritingAttemptSerializer(serializers.Serializer):
    """Serializer for creating writing attempts."""
    prompt_id = serializers.IntegerField()
    title = serializers.CharField(max_length=200, required=False)
    content = serializers.CharField()
    time_taken_minutes = serializers.IntegerField(min_value=0, required=False)


class UpdateWritingAttemptSerializer(serializers.Serializer):
    """Serializer for updating writing attempts."""
    title = serializers.CharField(max_length=200, required=False)
    content = serializers.CharField()
    time_taken_minutes = serializers.IntegerField(min_value=0, required=False)


class SubmitForReviewSerializer(serializers.Serializer):
    """Serializer for submitting attempts for review."""
    attempt_id = serializers.IntegerField()


class CreateWritingReviewSerializer(serializers.Serializer):
    """Serializer for creating writing reviews."""
    attempt_id = serializers.IntegerField()
    rating = serializers.IntegerField(min_value=1, max_value=5)
    feedback = serializers.CharField(max_length=2000)
    structure_feedback = serializers.CharField(max_length=500, required=False)
    content_feedback = serializers.CharField(max_length=500, required=False)
    grammar_feedback = serializers.CharField(max_length=500, required=False)
    vocabulary_feedback = serializers.CharField(max_length=500, required=False)
    suggestions = serializers.ListField(child=serializers.CharField(), required=False)


class GrammarCorrectionReviewSerializer(serializers.Serializer):
    """Serializer for reviewing grammar corrections."""
    correction_id = serializers.IntegerField()
    is_correct = serializers.BooleanField()
    feedback = serializers.CharField(max_length=500, required=False)


class WritingPromptSearchSerializer(serializers.Serializer):
    """Serializer for writing prompt search."""
    query = serializers.CharField(max_length=200, required=False)
    level = serializers.CharField(max_length=2, required=False)
    prompt_type = serializers.CharField(max_length=20, required=False)
    min_words = serializers.IntegerField(min_value=0, required=False)
    max_words = serializers.IntegerField(min_value=0, required=False)
    has_time_limit = serializers.BooleanField(required=False)
    is_featured = serializers.BooleanField(required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=50, default=20)


class WritingStatsSerializer(serializers.Serializer):
    """Serializer for writing statistics."""
    total_attempts = serializers.IntegerField()
    completed_attempts = serializers.IntegerField()
    total_words_written = serializers.IntegerField()
    average_word_count = serializers.FloatField()
    average_score = serializers.FloatField()
    current_streak_days = serializers.IntegerField()
    favorite_prompt_type = serializers.CharField()
    improvement_rate = serializers.FloatField()
    grammar_accuracy = serializers.FloatField()
    vocabulary_diversity = serializers.FloatField()
    current_level = serializers.CharField()
    level_progress = serializers.FloatField()


class WritingRecommendationSerializer(serializers.Serializer):
    """Serializer for writing recommendations."""
    prompts = WritingPromptSerializer(many=True)
    templates = WritingTemplateSerializer(many=True)
    next_challenges = WritingChallengeSerializer(many=True)
    personalized = serializers.BooleanField()
    based_on_level = serializers.BooleanField()
    based_on_performance = serializers.BooleanField()


class WritingAnalyticsSerializer(serializers.Serializer):
    """Serializer for writing analytics."""
    writing_frequency = serializers.JSONField()
    performance_trends = serializers.JSONField()
    skill_progression = serializers.JSONField()
    common_errors = serializers.JSONField()
    vocabulary_growth = serializers.JSONField()
    time_distribution = serializers.JSONField()
    improvement_areas = serializers.ListField()
    strengths = serializers.ListField()


class WritingGoalSerializer(serializers.Serializer):
    """Serializer for writing goals."""
    daily_word_goal = serializers.IntegerField()
    weekly_attempt_goal = serializers.IntegerField()
    monthly_score_goal = serializers.FloatField()
    current_progress = serializers.FloatField()
    goal_completion_percentage = serializers.FloatField()
    streak_days = serializers.IntegerField()
    next_milestone = serializers.CharField()


class ChallengeParticipationSerializer(serializers.Serializer):
    """Serializer for challenge participation."""
    challenge_id = serializers.IntegerField()


class UpdateChallengeProgressSerializer(serializers.Serializer):
    """Serializer for updating challenge progress."""
    attempts_completed = serializers.IntegerField(min_value=0)
    words_written = serializers.IntegerField(min_value=0)
    average_score = serializers.FloatField(min_value=0.0, max_value=100.0)
    days_completed = serializers.IntegerField(min_value=0)


class VocabularyReviewSerializer(serializers.Serializer):
    """Serializer for reviewing vocabulary."""
    vocabulary_id = serializers.IntegerField()
    mastery_level = serializers.FloatField(min_value=0.0, max_value=1.0)
    is_learned = serializers.BooleanField(default=False)


class WritingTemplateSearchSerializer(serializers.Serializer):
    """Serializer for writing template search."""
    template_type = serializers.CharField(max_length=50, required=False)
    level = serializers.CharField(max_length=2, required=False)
    page = serializers.IntegerField(min_value=1, default=1)
    page_size = serializers.IntegerField(min_value=1, max_value=50, default=20)


class WritingFeedbackRequestSerializer(serializers.Serializer):
    """Serializer for requesting AI feedback."""
    attempt_id = serializers.IntegerField()
    analysis_depth = serializers.ChoiceField(
        choices=['basic', 'standard', 'comprehensive'],
        default='standard'
    )
    focus_areas = serializers.ListField(
        child=serializers.ChoiceField([
            'grammar', 'vocabulary', 'structure', 'coherence', 'task_response'
        ]),
        required=False
    )


class WritingComparisonSerializer(serializers.Serializer):
    """Serializer for comparing writing attempts."""
    attempt_ids = serializers.ListField(child=serializers.IntegerField())
    comparison_metrics = serializers.ListField(
        child=serializers.ChoiceField([
            'score', 'word_count', 'grammar', 'vocabulary', 'coherence'
        ]),
        default=['score', 'word_count']
    )


class WritingExportSerializer(serializers.Serializer):
    """Serializer for exporting writing data."""
    attempt_ids = serializers.ListField(child=serializers.IntegerField())
    format = serializers.ChoiceField(choices=['pdf', 'docx', 'txt'])
    include_feedback = serializers.BooleanField(default=True)
    include_corrections = serializers.BooleanField(default=True)
    include_analytics = serializers.BooleanField(default=False)
