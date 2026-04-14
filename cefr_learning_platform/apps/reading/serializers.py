"""
Serializers for reading app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    Article, UserReadingProgress, VocabularyHighlight, ComprehensionQuestion,
    UserQuestionAnswer, ReadingChallenge, UserReadingChallenge, ReadingGoal, ReadingStats
)

class VocabularyHighlightSerializer(serializers.ModelSerializer):
    """Serializer for vocabulary highlights."""
    class Meta:
        model = VocabularyHighlight
        fields = [
            'id', 'word', 'definition', 'pronunciation', 'start_position',
            'end_position', 'context', 'example_sentence', 'synonyms',
            'related_words', 'difficulty_level', 'frequency_rank'
        ]

class ArticleSerializer(serializers.ModelSerializer):
    """Serializer for articles."""
    reading_time_formatted = serializers.SerializerMethodField()
    is_bookmarked = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Article
        fields = [
            'id', 'title', 'subtitle', 'summary', 'level', 'article_type',
            'word_count', 'estimated_reading_time', 'reading_time_formatted',
            'author', 'source', 'topics', 'tags', 'cover_image', 'audio_url',
            'difficulty_score', 'view_count', 'average_rating', 'is_premium',
            'created_at', 'published_at', 'is_bookmarked', 'user_progress'
        ]
    
    def get_reading_time_formatted(self, obj):
        """Format reading time."""
        if obj.estimated_reading_time:
            if obj.estimated_reading_time < 60:
                return f"{obj.estimated_reading_time} min"
            else:
                hours = obj.estimated_reading_time // 60
                mins = obj.estimated_reading_time % 60
                return f"{hours}h {mins}min"
        return "Unknown"
    
    def get_is_bookmarked(self, obj):
        """Check if article is bookmarked by user."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserReadingProgress.objects.get(user=user, article=obj)
                return progress.is_bookmarked
            except UserReadingProgress.DoesNotExist:
                return False
        return False
    
    def get_user_progress(self, obj):
        """Get user's reading progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserReadingProgress.objects.get(user=user, article=obj)
                return {
                    'percentage_read': progress.percentage_read,
                    'is_completed': progress.is_completed,
                    'user_rating': progress.user_rating
                }
            except UserReadingProgress.DoesNotExist:
                return None
        return None


class ArticleDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for articles with full content."""
    vocabulary_highlights = VocabularyHighlightSerializer(many=True, read_only=True)
    questions = serializers.SerializerMethodField()
    user_progress = serializers.SerializerMethodField()
    
    class Meta:
        model = Article
        fields = [
            'id', 'title', 'subtitle', 'content', 'summary', 'level',
            'article_type', 'word_count', 'estimated_reading_time',
            'author', 'source', 'original_url', 'topics', 'tags',
            'cover_image', 'audio_url', 'video_url', 'vocabulary_highlights',
            'comprehension_questions', 'discussion_points', 'difficulty_score',
            'avg_sentence_length', 'complex_words_ratio', 'view_count',
            'average_rating', 'is_premium', 'created_at', 'published_at',
            'questions', 'user_progress'
        ]
    
    def get_questions(self, obj):
        """Get comprehension questions."""
        questions = obj.questions.all().order_by('position')
        return ComprehensionQuestionSerializer(questions, many=True).data
    
    def get_user_progress(self, obj):
        """Get user's reading progress."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                progress = UserReadingProgress.objects.get(user=user, article=obj)
                return UserReadingProgressSerializer(progress).data
            except UserReadingProgress.DoesNotExist:
                return None
        return None


class UserReadingProgressSerializer(serializers.ModelSerializer):
    """Serializer for user reading progress."""
    article = ArticleSerializer(read_only=True)
    reading_speed_formatted = serializers.SerializerMethodField()
    
    class Meta:
        model = UserReadingProgress
        fields = [
            'id', 'article', 'words_read', 'percentage_read', 'current_position',
            'started_at', 'last_read_at', 'total_reading_time', 'reading_speed_wpm',
            'reading_speed_formatted', 'is_completed', 'is_bookmarked',
            'user_rating', 'user_notes', 'comprehension_score', 'quiz_completed'
        ]
        read_only_fields = [
            'words_read', 'percentage_read', 'total_reading_time',
            'reading_speed_wpm', 'is_completed'
        ]
    
    def get_reading_speed_formatted(self, obj):
        """Format reading speed."""
        if obj.reading_speed_wpm:
            return f"{obj.reading_speed_wpm:.0f} WPM"
        return "Unknown"





class ComprehensionQuestionSerializer(serializers.ModelSerializer):
    """Serializer for comprehension questions."""
    user_answer = serializers.SerializerMethodField()
    
    class Meta:
        model = ComprehensionQuestion
        fields = [
            'id', 'question_text', 'question_type', 'options', 'explanation',
            'difficulty', 'position', 'points', 'time_limit_seconds', 'user_answer'
        ]
    
    def get_user_answer(self, obj):
        """Get user's answer for this question."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                answer = UserQuestionAnswer.objects.get(user=user, question=obj)
                return {
                    'user_answer': answer.user_answer,
                    'is_correct': answer.is_correct,
                    'points_earned': answer.points_earned,
                    'answered_at': answer.answered_at
                }
            except UserQuestionAnswer.DoesNotExist:
                return None
        return None


class UserQuestionAnswerSerializer(serializers.ModelSerializer):
    """Serializer for user question answers."""
    question = ComprehensionQuestionSerializer(read_only=True)
    
    class Meta:
        model = UserQuestionAnswer
        fields = [
            'id', 'question', 'user_answer', 'is_correct', 'points_earned',
            'answered_at', 'time_taken_seconds', 'attempt_number', 'hints_used'
        ]
        read_only_fields = [
            'is_correct', 'points_earned', 'answered_at'
        ]


class ReadingChallengeSerializer(serializers.ModelSerializer):
    """Serializer for reading challenges."""
    is_participating = serializers.SerializerMethodField()
    progress = serializers.SerializerMethodField()
    
    class Meta:
        model = ReadingChallenge
        fields = [
            'id', 'title', 'description', 'challenge_type', 'min_level',
            'max_level', 'target_words', 'target_articles', 'target_time_minutes',
            'requirements', 'coin_reward', 'xp_reward', 'badge_reward',
            'start_date', 'end_date', 'is_active', 'max_participants',
            'is_participating', 'progress', 'created_at'
        ]
    
    def get_is_participating(self, obj):
        """Check if user is participating."""
        if 'request' in self.context:
            user = self.context['request'].user
            return UserReadingChallenge.objects.filter(
                user=user, challenge=obj
            ).exists()
        return False
    
    def get_progress(self, obj):
        """Get user's progress in challenge."""
        if 'request' in self.context:
            user = self.context['request'].user
            try:
                participation = UserReadingChallenge.objects.get(
                    user=user, challenge=obj
                )
                return {
                    'words_read': participation.words_read,
                    'articles_read': participation.articles_read,
                    'time_spent_minutes': participation.time_spent_minutes,
                    'score': participation.score,
                    'is_completed': participation.is_completed
                }
            except UserReadingChallenge.DoesNotExist:
                return None
        return None


class UserReadingChallengeSerializer(serializers.ModelSerializer):
    """Serializer for user reading challenge participation."""
    challenge = ReadingChallengeSerializer(read_only=True)
    
    class Meta:
        model = UserReadingChallenge
        fields = [
            'id', 'challenge', 'words_read', 'articles_read', 'time_spent_minutes',
            'progress_data', 'score', 'rank', 'is_completed', 'completed_at',
            'coins_earned', 'xp_earned', 'badge_earned', 'joined_at'
        ]
        read_only_fields = [
            'score', 'rank', 'coins_earned', 'xp_earned', 'badge_earned'
        ]


class ReadingGoalSerializer(serializers.ModelSerializer):
    """Serializer for reading goals."""
    class Meta:
        model = ReadingGoal
        fields = [
            'id', 'goal_type', 'target_value', 'target_date',
            'current_progress', 'is_completed', 'completed_at',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'current_progress', 'is_completed', 'completed_at',
            'created_at', 'updated_at'
        ]
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class ReadingStatsSerializer(serializers.ModelSerializer):
    """Serializer for reading statistics."""
    class Meta:
        model = ReadingStats
        fields = [
            'id', 'date', 'articles_read', 'words_read', 'time_spent_minutes',
            'average_speed_wpm', 'questions_answered', 'correct_answers',
            'accuracy_rate', 'new_words_learned', 'vocabulary_highlights_viewed',
            'reading_streak', 'improvement_rate', 'created_at', 'updated_at'
        ]


class ReadingProgressUpdateSerializer(serializers.Serializer):
    """Serializer for updating reading progress."""
    article_id = serializers.IntegerField()
    words_read = serializers.IntegerField(min_value=0)
    current_position = serializers.IntegerField(min_value=0)
    reading_time_seconds = serializers.IntegerField(min_value=0)
    
    def validate_article_id(self, value):
        """Validate article exists."""
        try:
            Article.objects.get(id=value)
        except Article.DoesNotExist:
            raise serializers.ValidationError("Article not found")
        return value


class QuestionAnswerSerializer(serializers.Serializer):
    """Serializer for answering comprehension questions."""
    question_id = serializers.IntegerField()
    answer = serializers.CharField()
    time_taken_seconds = serializers.IntegerField(min_value=0, required=False)
    
    def validate_question_id(self, value):
        """Validate question exists."""
        try:
            ComprehensionQuestion.objects.get(id=value)
        except ComprehensionQuestion.DoesNotExist:
            raise serializers.ValidationError("Question not found")
        return value


class ReadingStatsSummarySerializer(serializers.Serializer):
    """Serializer for reading statistics summary."""
    total_articles = serializers.IntegerField()
    total_words = serializers.IntegerField()
    total_time_minutes = serializers.IntegerField()
    average_speed_wpm = serializers.FloatField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    average_accuracy = serializers.FloatField()
    vocabulary_learned = serializers.IntegerField()
    challenges_completed = serializers.IntegerField()
    improvement_rate = serializers.FloatField()
