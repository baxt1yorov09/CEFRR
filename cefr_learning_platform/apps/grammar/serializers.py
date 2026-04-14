"""
Serializers for Grammar API.
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import (
    GrammarTopic, GrammarExercise, UserGrammarProgress,
    GrammarTestAttempt, GrammarChatSession, GrammarUserStats
)

User = get_user_model()


class GrammarTopicSerializer(serializers.ModelSerializer):
    """Serializer for GrammarTopic model."""
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = GrammarTopic
        fields = [
            'id', 'title', 'slug', 'level', 'category', 'difficulty',
            'description', 'duration_minutes', 'exercise_count', 
            'video_url', 'icon', 'color', 'order', 'user_progress'
        ]
    
    def get_user_progress(self, obj):
        """Get user's progress for this topic."""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            try:
                progress = UserGrammarProgress.objects.get(
                    user=request.user, 
                    topic=obj
                )
                return {
                    'status': progress.status,
                    'completion_percentage': progress.completion_percentage,
                    'accuracy_percentage': progress.accuracy_percentage,
                    'test_score': progress.test_score,
                    'exercises_completed': progress.exercises_completed,
                    'last_accessed': progress.last_accessed
                }
            except UserGrammarProgress.DoesNotExist:
                return {
                    'status': 'not_started',
                    'completion_percentage': 0,
                    'accuracy_percentage': 0,
                    'test_score': None,
                    'exercises_completed': 0,
                    'last_accessed': None
                }
        return None


class GrammarTopicDetailSerializer(GrammarTopicSerializer):
    """Detailed serializer for GrammarTopic with full content."""
    
    class Meta(GrammarTopicSerializer.Meta):
        fields = GrammarTopicSerializer.Meta.fields + [
            'explanation', 'form_text', 'usage_rules', 'time_markers',
            'common_mistakes', 'examples'
        ]


class GrammarExerciseSerializer(serializers.ModelSerializer):
    """Serializer for GrammarExercise model."""
    
    class Meta:
        model = GrammarExercise
        fields = [
            'id', 'exercise_type', 'question_text', 'options',
            'hint', 'difficulty', 'order', 'points'
        ]
        # Don't include correct_answer and explanation in list view


class GrammarExerciseDetailSerializer(GrammarExerciseSerializer):
    """Detailed serializer for GrammarExercise with answers."""
    
    class Meta(GrammarExerciseSerializer.Meta):
        fields = GrammarExerciseSerializer.Meta.fields + [
            'correct_answer', 'explanation'
        ]


class UserGrammarProgressSerializer(serializers.ModelSerializer):
    """Serializer for UserGrammarProgress model."""
    topic_title = serializers.CharField(source='topic.title', read_only=True)
    topic_level = serializers.CharField(source='topic.level', read_only=True)
    topic_category = serializers.CharField(source='topic.category', read_only=True)
    completion_percentage = serializers.ReadOnlyField()
    accuracy_percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = UserGrammarProgress
        fields = [
            'id', 'topic', 'topic_title', 'topic_level', 'topic_category',
            'status', 'exercises_completed', 'exercises_correct',
            'completion_percentage', 'accuracy_percentage', 'test_score',
            'test_attempts', 'best_test_score', 'time_spent_seconds',
            'last_accessed', 'completed_at', 'xp_earned', 'coins_earned'
        ]
        read_only_fields = ['xp_earned', 'coins_earned']


class GrammarTestAttemptSerializer(serializers.ModelSerializer):
    """Serializer for GrammarTestAttempt model."""
    topic_title = serializers.CharField(source='topic.title', read_only=True)
    topic_level = serializers.CharField(source='topic.level', read_only=True)
    
    class Meta:
        model = GrammarTestAttempt
        fields = [
            'id', 'topic', 'topic_title', 'topic_level', 'started_at',
            'completed_at', 'total_questions', 'correct_answers',
            'score_percentage', 'time_taken_seconds', 'passed',
            'performance_breakdown', 'xp_earned', 'coins_earned', 'badge_earned'
        ]
        read_only_fields = [
            'score_percentage', 'passed', 'xp_earned', 'coins_earned', 'badge_earned'
        ]


class GrammarTestSubmissionSerializer(serializers.Serializer):
    """Serializer for submitting test answers."""
    answers = serializers.ListField(
        child=serializers.DictField(),
        min_length=1
    )
    
    def validate_answers(self, value):
        """Validate answers format."""
        required_fields = ['question_id', 'answer']
        for answer in value:
            if not all(field in answer for field in required_fields):
                raise serializers.ValidationError(
                    "Each answer must contain 'question_id' and 'answer' fields"
                )
        return value


class GrammarChatSessionSerializer(serializers.ModelSerializer):
    """Serializer for GrammarChatSession model."""
    topic_title = serializers.CharField(source='topic.title', read_only=True)
    
    class Meta:
        model = GrammarChatSession
        fields = [
            'id', 'session_id', 'topic', 'topic_title', 'messages',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['session_id']


class GrammarChatMessageSerializer(serializers.Serializer):
    """Serializer for chat messages."""
    message = serializers.CharField(max_length=2000)
    topic_id = serializers.IntegerField(required=False)


class GrammarUserStatsSerializer(serializers.ModelSerializer):
    """Serializer for GrammarUserStats model."""
    
    class Meta:
        model = GrammarUserStats
        fields = [
            'total_topics_completed', 'total_topics_in_progress',
            'overall_progress_percentage', 'a1_completed', 'a2_completed',
            'b1_completed', 'b2_completed', 'c1_completed', 'c2_completed',
            'average_score', 'total_time_spent_minutes', 'current_streak_days',
            'strengths', 'weaknesses', 'total_xp_earned', 'total_coins_earned',
            'badges_earned'
        ]
        read_only_fields = ['total_xp_earned', 'total_coins_earned']


class GrammarProgressDetailSerializer(serializers.Serializer):
    """Serializer for detailed progress overview."""
    total_topics = serializers.IntegerField()
    completed_topics = serializers.IntegerField()
    in_progress_topics = serializers.IntegerField()
    not_started_topics = serializers.IntegerField()
    overall_percentage = serializers.FloatField()
    by_level = serializers.DictField()
    strengths = serializers.ListField()
    weaknesses = serializers.ListField()
    recent_activity = serializers.ListField()
    recommendations = serializers.ListField()


class ExerciseSubmissionSerializer(serializers.Serializer):
    """Serializer for submitting exercise answers."""
    answer = serializers.CharField(max_length=500)
    time_spent_seconds = serializers.IntegerField(required=False, default=0)


class GrammarTopicListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for topic lists."""
    
    class Meta:
        model = GrammarTopic
        fields = [
            'id', 'title', 'slug', 'level', 'category', 'difficulty',
            'description', 'duration_minutes', 'exercise_count',
            'icon', 'color'
        ]
