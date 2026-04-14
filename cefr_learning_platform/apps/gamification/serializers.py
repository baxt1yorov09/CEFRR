"""
Serializers for gamification app.
"""
from rest_framework import serializers
from django.utils import timezone
from .models import (
    UserStats, Badge, UserBadge, DailyGoal, CoinTransaction,
    XPTransaction, Leaderboard, Reward, UserRewardPurchase, StreakFreeze
)


class UserStatsSerializer(serializers.ModelSerializer):
    """Serializer for user statistics."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    level_progress = serializers.SerializerMethodField()
    xp_percentage = serializers.SerializerMethodField()
    next_level_xp = serializers.SerializerMethodField()
    
    class Meta:
        model = UserStats
        fields = [
            'id', 'user', 'user_email', 'total_xp', 'current_level', 'xp_to_next_level',
            'level_progress', 'xp_percentage', 'next_level_xp', 'total_coins_earned',
            'total_coins_spent', 'current_coins', 'current_streak', 'longest_streak',
            'total_active_days', 'streak_freeze_count', 'lessons_completed',
            'tests_passed', 'books_read', 'movies_watched', 'words_learned',
            'total_study_minutes', 'friends_count', 'forum_posts', 'helpful_answers',
            'challenges_won', 'challenges_lost', 'global_rank', 'country_rank',
            'level_rank', 'created_at', 'updated_at'
        ]
    
    def get_level_progress(self, obj):
        """Get level progress as fraction."""
        if obj.xp_to_next_level > 0:
            return obj.total_xp / obj.xp_to_next_level
        return 0
    
    def get_xp_percentage(self, obj):
        """Get XP percentage for current level."""
        if obj.xp_to_next_level > 0:
            return int((obj.total_xp / obj.xp_to_next_level) * 100)
        return 0
    
    def get_next_level_xp(self, obj):
        """Get XP needed for next level."""
        return obj.xp_to_next_level - obj.total_xp


class BadgeSerializer(serializers.ModelSerializer):
    """Serializer for badges."""
    is_earned = serializers.SerializerMethodField()
    earned_at = serializers.SerializerMethodField()
    
    class Meta:
        model = Badge
        fields = [
            'id', 'name', 'code', 'description', 'category', 'rarity', 'icon',
            'requirement_type', 'requirement_value', 'coin_reward', 'xp_reward',
            'is_active', 'is_hidden', 'is_earned', 'earned_at', 'created_at'
        ]
    
    def get_is_earned(self, obj):
        """Check if badge is earned by current user."""
        if 'request' in self.context:
            user = self.context['request'].user
            return UserBadge.objects.filter(user=user, badge=obj).exists()
        return False
    
    def get_earned_at(self, obj):
        """Get when badge was earned."""
        if 'request' in self.context:
            user = self.context['request'].user
            user_badge = UserBadge.objects.filter(user=user, badge=obj).first()
            return user_badge.earned_at if user_badge else None
        return None


class UserBadgeSerializer(serializers.ModelSerializer):
    """Serializer for user's earned badges."""
    badge_details = BadgeSerializer(source='badge', read_only=True)
    
    class Meta:
        model = UserBadge
        fields = [
            'id', 'user', 'badge', 'badge_details', 'earned_at', 'is_showcased'
        ]


class DailyGoalSerializer(serializers.ModelSerializer):
    """Serializer for daily goals."""
    progress_percentage = serializers.SerializerMethodField()
    is_goal_completed = serializers.SerializerMethodField()
    
    class Meta:
        model = DailyGoal
        fields = [
            'id', 'user', 'date', 'study_minutes_goal', 'study_minutes_achieved',
            'new_words_goal', 'new_words_achieved', 'tests_goal', 'tests_achieved',
            'lessons_goal', 'lessons_achieved', 'movies_goal', 'movies_achieved',
            'speaking_goal', 'speaking_achieved', 'is_completed',
            'completion_reward_given', 'progress_percentage', 'is_goal_completed',
            'created_at', 'updated_at'
        ]
    
    def get_progress_percentage(self, obj):
        """Get overall progress percentage."""
        total_goals = 0
        completed_goals = 0
        
        if obj.study_minutes_goal > 0:
            total_goals += 1
            if obj.study_minutes_achieved >= obj.study_minutes_goal:
                completed_goals += 1
        
        if obj.new_words_goal > 0:
            total_goals += 1
            if obj.new_words_achieved >= obj.new_words_goal:
                completed_goals += 1
        
        if obj.tests_goal > 0:
            total_goals += 1
            if obj.tests_achieved >= obj.tests_goal:
                completed_goals += 1
        
        if obj.lessons_goal > 0:
            total_goals += 1
            if obj.lessons_achieved >= obj.lessons_goal:
                completed_goals += 1
        
        if obj.movies_goal > 0:
            total_goals += 1
            if obj.movies_achieved >= obj.movies_goal:
                completed_goals += 1
        
        if obj.speaking_goal > 0:
            total_goals += 1
            if obj.speaking_achieved >= obj.speaking_goal:
                completed_goals += 1
        
        return int((completed_goals / total_goals) * 100) if total_goals > 0 else 0
    
    def get_is_goal_completed(self, obj):
        """Check if individual goals are completed."""
        return {
            'study_minutes': obj.study_minutes_achieved >= obj.study_minutes_goal,
            'new_words': obj.new_words_achieved >= obj.new_words_goal,
            'tests': obj.tests_achieved >= obj.tests_goal,
            'lessons': obj.lessons_achieved >= obj.lessons_goal,
            'movies': obj.movies_achieved >= obj.movies_goal,
            'speaking': obj.speaking_achieved >= obj.speaking_goal,
        }


class CoinTransactionSerializer(serializers.ModelSerializer):
    """Serializer for coin transactions."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = CoinTransaction
        fields = [
            'id', 'user', 'user_email', 'transaction_type', 'amount', 'description',
            'balance_after', 'related_object_type', 'related_object_id', 'created_at'
        ]


class XPTransactionSerializer(serializers.ModelSerializer):
    """Serializer for XP transactions."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = XPTransaction
        fields = [
            'id', 'user', 'user_email', 'amount', 'reason', 'balance_after',
            'related_object_type', 'related_object_id', 'created_at'
        ]


class LeaderboardSerializer(serializers.ModelSerializer):
    """Serializer for leaderboard entries."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    user_profile = serializers.SerializerMethodField()
    rank_change = serializers.SerializerMethodField()
    
    class Meta:
        model = Leaderboard
        fields = [
            'id', 'user', 'user_email', 'user_profile', 'leaderboard_type',
            'metric', 'rank', 'score', 'previous_rank', 'rank_change',
            'period_start', 'period_end', 'metadata', 'created_at', 'updated_at'
        ]
    
    def get_user_profile(self, obj):
        """Get user profile data."""
        user = obj.user
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'profile_photo': getattr(user, 'profile_photo', None),
            'current_level': getattr(user, 'current_level', 'A1'),
            'current_streak': getattr(user, 'current_streak', 0)
        }
    
    def get_rank_change(self, obj):
        """Calculate rank change."""
        if obj.previous_rank is not None:
            return obj.previous_rank - obj.rank
        return 0


class RewardSerializer(serializers.ModelSerializer):
    """Serializer for rewards."""
    is_purchased = serializers.SerializerMethodField()
    purchase_count = serializers.SerializerMethodField()
    can_afford = serializers.SerializerMethodField()
    
    class Meta:
        model = Reward
        fields = [
            'id', 'name', 'description', 'reward_type', 'coin_cost',
            'duration_days', 'unlocks', 'max_purchases', 'is_active',
            'is_featured', 'icon', 'image', 'is_purchased', 'purchase_count',
            'can_afford', 'created_at', 'updated_at'
        ]
    
    def get_is_purchased(self, obj):
        """Check if user has purchased this reward."""
        if 'request' in self.context:
            user = self.context['request'].user
            return UserRewardPurchase.objects.filter(
                user=user, reward=obj, is_active=True
            ).exists()
        return False
    
    def get_purchase_count(self, obj):
        """Get user's purchase count for this reward."""
        if 'request' in self.context:
            user = self.context['request'].user
            return UserRewardPurchase.objects.filter(user=user, reward=obj).count()
        return 0
    
    def get_can_afford(self, obj):
        """Check if user can afford this reward."""
        if 'request' in self.context:
            user = self.context['request'].user
            stats = getattr(user, 'gamification_stats', None)
            if stats:
                return stats.current_coins >= obj.coin_cost
        return False


class UserRewardPurchaseSerializer(serializers.ModelSerializer):
    """Serializer for user reward purchases."""
    reward_details = RewardSerializer(source='reward', read_only=True)
    
    class Meta:
        model = UserRewardPurchase
        fields = [
            'id', 'user', 'reward', 'reward_details', 'coins_spent',
            'purchase_data', 'is_active', 'expires_at', 'purchased_at'
        ]


class RewardPurchaseSerializer(serializers.Serializer):
    """Serializer for purchasing rewards."""
    reward_id = serializers.IntegerField()
    
    def validate_reward_id(self, value):
        """Validate reward exists and is active."""
        try:
            reward = Reward.objects.get(id=value, is_active=True)
        except Reward.DoesNotExist:
            raise serializers.ValidationError("Reward not found or not available")
        return value


class StreakFreezeSerializer(serializers.ModelSerializer):
    """Serializer for streak freezes."""
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = StreakFreeze
        fields = [
            'id', 'user', 'user_email', 'freeze_date', 'reason', 'source', 'created_at'
        ]


class GamificationStatsSerializer(serializers.Serializer):
    """Serializer for comprehensive gamification statistics."""
    total_xp = serializers.IntegerField()
    current_level = serializers.IntegerField()
    current_coins = serializers.IntegerField()
    current_streak = serializers.IntegerField()
    longest_streak = serializers.IntegerField()
    total_active_days = serializers.IntegerField()
    badges_earned = serializers.IntegerField()
    total_badges_available = serializers.IntegerField()
    global_rank = serializers.IntegerField()
    country_rank = serializers.IntegerField()
    level_rank = serializers.IntegerField()
    lessons_completed = serializers.IntegerField()
    tests_passed = serializers.IntegerField()
    words_learned = serializers.IntegerField()
    coins_earned_today = serializers.IntegerField()
    xp_earned_today = serializers.IntegerField()
    daily_goals_completed = serializers.BooleanField()
    weekly_goals_completed = serializers.IntegerField()


class LeaderboardStatsSerializer(serializers.Serializer):
    """Serializer for leaderboard statistics."""
    current_rank = serializers.IntegerField()
    total_users = serializers.IntegerField()
    rank_percentage = serializers.FloatField()
    users_above = serializers.IntegerField()
    users_below = serializers.IntegerField()
    rank_change_today = serializers.IntegerField()
    rank_change_week = serializers.IntegerField()
    top_10_percentage = serializers.BooleanField()


class BadgeProgressSerializer(serializers.Serializer):
    """Serializer for badge progress tracking."""
    badge_code = serializers.CharField()
    badge_name = serializers.CharField()
    badge_icon = serializers.CharField()
    is_earned = serializers.BooleanField()
    progress_percentage = serializers.FloatField()
    current_value = serializers.IntegerField()
    required_value = serializers.IntegerField()
    next_milestone = serializers.CharField()
    estimated_completion = serializers.CharField()


class DailyGoalsUpdateSerializer(serializers.Serializer):
    """Serializer for updating daily goals progress."""
    goal_type = serializers.ChoiceField(choices=[
        'study_minutes', 'new_words', 'tests', 'lessons', 'movies', 'speaking'
    ])
    amount = serializers.IntegerField(min_value=0)
    
    def validate_amount(self, value):
        """Validate amount is positive."""
        if value < 0:
            raise serializers.ValidationError("Amount must be positive")
        return value


class CoinTransferSerializer(serializers.Serializer):
    """Serializer for transferring coins between users."""
    recipient_email = serializers.EmailField()
    amount = serializers.IntegerField(min_value=1)
    message = serializers.CharField(max_length=200, required=False)
    
    def validate_amount(self, value):
        """Validate transfer amount."""
        if 'request' in self.context:
            user = self.context['request'].user
            stats = getattr(user, 'gamification_stats', None)
            if stats and stats.current_coins < value:
                raise serializers.ValidationError("Insufficient coins")
        return value
    
    def validate_recipient_email(self, value):
        """Validate recipient exists and is not self."""
        if 'request' in self.context:
            user = self.context['request'].user
            if value == user.email:
                raise serializers.ValidationError("Cannot transfer coins to yourself")
            
            from django.contrib.auth import get_user_model
            User = get_user_model()
            if not User.objects.filter(email=value).exists():
                raise serializers.ValidationError("Recipient not found")
        return value
