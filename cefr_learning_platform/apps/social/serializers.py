"""
Serializers for social features app.
"""
from rest_framework import serializers
from django.utils import timezone
from django.db.models import Q, Count, Avg
from .models import (
    Friendship, Conversation, ChatMessage, StudyGroup, GroupMembership,
    ForumCategory, ForumPost, ForumReply, Challenge, Leaderboard, UserActivity
)


class FriendshipSerializer(serializers.ModelSerializer):
    """Serializer for friendships."""
    from_user_name = serializers.CharField(source='from_user.email', read_only=True)
    to_user_name = serializers.CharField(source='to_user.email', read_only=True)
    from_user_profile = serializers.SerializerMethodField()
    to_user_profile = serializers.SerializerMethodField()
    
    class Meta:
        model = Friendship
        fields = [
            'id', 'from_user', 'to_user', 'from_user_name', 'to_user_name',
            'from_user_profile', 'to_user_profile', 'status', 'message',
            'created_at', 'accepted_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'accepted_at', 'updated_at']
    
    def get_from_user_profile(self, obj):
        """Get from user profile data."""
        user = obj.from_user
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'streak_days': getattr(user, 'current_streak', 0),
            'total_xp': getattr(user, 'total_xp', 0),
            'profile_photo': getattr(user, 'profile_photo', None)
        }
    
    def get_to_user_profile(self, obj):
        """Get to user profile data."""
        user = obj.to_user
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'streak_days': getattr(user, 'current_streak', 0),
            'total_xp': getattr(user, 'total_xp', 0),
            'profile_photo': getattr(user, 'profile_photo', None)
        }


class FriendshipCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating friendship requests."""
    class Meta:
        model = Friendship
        fields = ['to_user', 'message']
    
    def validate_to_user(self, value):
        """Validate that user is not trying to friend themselves."""
        if value == self.context['request'].user:
            raise serializers.ValidationError("You cannot send a friend request to yourself")
        return value


class ConversationSerializer(serializers.ModelSerializer):
    """Serializer for conversations."""
    participants_info = serializers.SerializerMethodField()
    last_message = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Conversation
        fields = [
            'id', 'conversation_type', 'name', 'description', 'avatar',
            'is_private', 'max_members', 'participants_info', 'last_message',
            'unread_count', 'created_at', 'last_message_at'
        ]
    
    def get_participants_info(self, obj):
        """Get participants information."""
        participants = obj.participants.all()
        return [
            {
                'id': user.id,
                'email': user.email,
                'first_name': getattr(user, 'first_name', ''),
                'last_name': getattr(user, 'last_name', ''),
                'profile_photo': getattr(user, 'profile_photo', None),
                'is_online': getattr(user, 'is_online', False)
            }
            for user in participants
        ]
    
    def get_last_message(self, obj):
        """Get last message preview."""
        last_message = obj.messages.last()
        if last_message:
            return {
                'sender': last_message.sender.email,
                'text': last_message.text[:100],
                'message_type': last_message.message_type,
                'created_at': last_message.created_at
            }
        return None
    
    def get_unread_count(self, obj):
        """Get unread message count for current user."""
        if 'request' in self.context:
            user = self.context['request'].user
            return obj.messages.filter(
                ~Q(sender=user),
                is_read=False
            ).count()
        return 0


class ChatMessageSerializer(serializers.ModelSerializer):
    """Serializer for chat messages."""
    sender_name = serializers.CharField(source='sender.email', read_only=True)
    sender_profile = serializers.SerializerMethodField()
    is_mine = serializers.SerializerMethodField()
    
    class Meta:
        model = ChatMessage
        fields = [
            'id', 'conversation', 'sender', 'sender_name', 'sender_profile',
            'message_type', 'text', 'file', 'voice_duration', 'metadata',
            'is_read', 'is_edited', 'is_deleted', 'created_at', 'updated_at',
            'read_at', 'is_mine'
        ]
        read_only_fields = ['is_read', 'is_edited', 'is_deleted', 'read_at']
    
    def get_sender_profile(self, obj):
        """Get sender profile."""
        user = obj.sender
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }
    
    def get_is_mine(self, obj):
        """Check if message is from current user."""
        if 'request' in self.context:
            return obj.sender == self.context['request'].user
        return False


class ChatMessageCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating chat messages."""
    class Meta:
        model = ChatMessage
        fields = ['message_type', 'text', 'file', 'metadata']
    
    def validate(self, data):
        """Validate message data."""
        message_type = data.get('message_type', 'text')
        
        if message_type == 'text' and not data.get('text'):
            raise serializers.ValidationError("Text message cannot be empty")
        
        if message_type in ['file', 'image'] and not data.get('file'):
            raise serializers.ValidationError("File is required for file/image messages")
        
        return data


class StudyGroupSerializer(serializers.ModelSerializer):
    """Serializer for study groups."""
    admin_name = serializers.CharField(source='admin.email', read_only=True)
    member_count = serializers.IntegerField(read_only=True)
    is_member = serializers.SerializerMethodField()
    user_role = serializers.SerializerMethodField()
    
    class Meta:
        model = StudyGroup
        fields = [
            'id', 'name', 'description', 'level', 'topic', 'language',
            'max_members', 'is_private', 'requires_approval', 'admin_name',
            'avatar', 'banner', 'member_count', 'activity_score', 'is_member',
            'user_role', 'created_at', 'updated_at'
        ]
        read_only_fields = ['member_count', 'activity_score']
    
    def get_is_member(self, obj):
        """Check if current user is a member."""
        if 'request' in self.context:
            user = self.context['request'].user
            return obj.memberships.filter(user=user, status='active').exists()
        return False
    
    def get_user_role(self, obj):
        """Get user's role in the group."""
        if 'request' in self.context:
            user = self.context['request'].user
            membership = obj.memberships.filter(user=user, status='active').first()
            return membership.role if membership else None
        return None


class StudyGroupCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating study groups."""
    class Meta:
        model = StudyGroup
        fields = [
            'name', 'description', 'level', 'topic', 'language',
            'max_members', 'is_private', 'requires_approval', 'avatar', 'banner'
        ]
    
    def create(self, validated_data):
        """Create study group and make creator admin."""
        user = self.context['request'].user
        
        # Create conversation first
        conversation = Conversation.objects.create(
            conversation_type='group',
            name=validated_data['name']
        )
        
        # Create group
        group = StudyGroup.objects.create(
            conversation=conversation,
            admin=user,
            **validated_data
        )
        
        # Add creator as admin member
        GroupMembership.objects.create(
            group=group,
            user=user,
            role='admin',
            status='active'
        )
        
        # Add to conversation participants
        conversation.participants.add(user)
        
        return group


class GroupMembershipSerializer(serializers.ModelSerializer):
    """Serializer for group memberships."""
    user_name = serializers.CharField(source='user.email', read_only=True)
    user_profile = serializers.SerializerMethodField()
    
    class Meta:
        model = GroupMembership
        fields = [
            'id', 'group', 'user', 'user_name', 'user_profile', 'status',
            'role', 'last_active', 'message_count', 'contribution_score',
            'joined_at', 'updated_at'
        ]
    
    def get_user_profile(self, obj):
        """Get user profile."""
        user = obj.user
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }


class ForumCategorySerializer(serializers.ModelSerializer):
    """Serializer for forum categories."""
    post_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = ForumCategory
        fields = [
            'id', 'name', 'description', 'icon', 'color', 'can_post',
            'can_reply', 'min_level', 'post_count', 'member_count',
            'order', 'is_active'
        ]


class ForumPostSerializer(serializers.ModelSerializer):
    """Serializer for forum posts."""
    author_name = serializers.CharField(source='author.email', read_only=True)
    author_profile = serializers.SerializerMethodField()
    category_name = serializers.CharField(source='category.name', read_only=True)
    vote_score = serializers.SerializerMethodField()
    reply_count = serializers.IntegerField(read_only=True)
    is_upvoted = serializers.SerializerMethodField()
    
    class Meta:
        model = ForumPost
        fields = [
            'id', 'category', 'category_name', 'author', 'author_name',
            'author_profile', 'title', 'content', 'tags', 'attachments',
            'is_pinned', 'is_locked', 'is_approved', 'views_count',
            'reply_count', 'upvotes', 'downvotes', 'vote_score',
            'is_upvoted', 'slug', 'created_at', 'updated_at',
            'last_reply_at'
        ]
        read_only_fields = [
            'views_count', 'reply_count', 'upvotes', 'downvotes',
            'slug', 'created_at', 'updated_at', 'last_reply_at'
        ]
    
    def get_author_profile(self, obj):
        """Get author profile."""
        user = obj.author
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }
    
    def get_vote_score(self, obj):
        """Get vote score."""
        return obj.get_vote_score()
    
    def get_is_upvoted(self, obj):
        """Check if current user upvoted this post."""
        if 'request' in self.context:
            user = self.context['request'].user
            # This would require a separate vote model
            return False
        return False


class ForumPostCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating forum posts."""
    class Meta:
        model = ForumPost
        fields = [
            'category', 'title', 'content', 'tags', 'attachments'
        ]


class ForumReplySerializer(serializers.ModelSerializer):
    """Serializer for forum replies."""
    author_name = serializers.CharField(source='author.email', read_only=True)
    author_profile = serializers.SerializerMethodField()
    vote_score = serializers.SerializerMethodField()
    is_upvoted = serializers.SerializerMethodField()
    children = serializers.SerializerMethodField()
    
    class Meta:
        model = ForumReply
        fields = [
            'id', 'post', 'author', 'author_name', 'author_profile',
            'content', 'attachments', 'is_best_answer', 'is_approved',
            'upvotes', 'downvotes', 'vote_score', 'is_upvoted', 'parent',
            'children', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'upvotes', 'downvotes', 'created_at', 'updated_at'
        ]
    
    def get_author_profile(self, obj):
        """Get author profile."""
        user = obj.author
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }
    
    def get_vote_score(self, obj):
        """Get vote score."""
        return obj.get_vote_score()
    
    def get_is_upvoted(self, obj):
        """Check if current user upvoted this reply."""
        if 'request' in self.context:
            user = self.context['request'].user
            # This would require a separate vote model
            return False
        return False
    
    def get_children(self, obj):
        """Get child replies."""
        children = obj.children.filter(is_approved=True).order_by('created_at')
        return ForumReplySerializer(children, many=True, context=self.context).data


class ForumReplyCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating forum replies."""
    class Meta:
        model = ForumReply
        fields = ['post', 'content', 'attachments', 'parent']


class ChallengeSerializer(serializers.ModelSerializer):
    """Serializer for challenges."""
    challenger_name = serializers.CharField(source='challenger.email', read_only=True)
    challenged_name = serializers.CharField(source='challenged.email', read_only=True)
    challenger_profile = serializers.SerializerMethodField()
    challenged_profile = serializers.SerializerMethodField()
    winner_name = serializers.CharField(source='winner.email', read_only=True)
    
    class Meta:
        model = Challenge
        fields = [
            'id', 'challenger', 'challenged', 'challenger_name', 'challenged_name',
            'challenger_profile', 'challenged_profile', 'challenge_type',
            'status', 'target_score', 'time_limit_minutes', 'difficulty',
            'challenger_score', 'challenged_score', 'winner', 'winner_name',
            'challenge_data', 'created_at', 'accepted_at', 'started_at',
            'completed_at', 'expires_at'
        ]
        read_only_fields = [
            'challenger_score', 'challenged_score', 'winner',
            'created_at', 'accepted_at', 'started_at', 'completed_at'
        ]
    
    def get_challenger_profile(self, obj):
        """Get challenger profile."""
        user = obj.challenger
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }
    
    def get_challenged_profile(self, obj):
        """Get challenged profile."""
        user = obj.challenged
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }


class ChallengeCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating challenges."""
    class Meta:
        model = Challenge
        fields = [
            'challenged', 'challenge_type', 'target_score',
            'time_limit_minutes', 'difficulty'
        ]
    
    def validate_challenged(self, value):
        """Validate that user is not challenging themselves."""
        if value == self.context['request'].user:
            raise serializers.ValidationError("You cannot challenge yourself")
        return value


class LeaderboardSerializer(serializers.ModelSerializer):
    """Serializer for leaderboards."""
    user_name = serializers.CharField(source='user.email', read_only=True)
    user_profile = serializers.SerializerMethodField()
    
    class Meta:
        model = Leaderboard
        fields = [
            'id', 'user', 'user_name', 'user_profile', 'leaderboard_type',
            'rank', 'score', 'metric_name', 'metadata', 'period_start',
            'period_end', 'updated_at'
        ]
    
    def get_user_profile(self, obj):
        """Get user profile."""
        user = obj.user
        return {
            'id': user.id,
            'email': user.email,
            'first_name': getattr(user, 'first_name', ''),
            'last_name': getattr(user, 'last_name', ''),
            'current_level': getattr(user, 'current_level', ''),
            'profile_photo': getattr(user, 'profile_photo', None)
        }


class UserActivitySerializer(serializers.ModelSerializer):
    """Serializer for user activities."""
    related_user_name = serializers.CharField(source='related_user.email', read_only=True)
    
    class Meta:
        model = UserActivity
        fields = [
            'id', 'user', 'activity_type', 'description', 'related_user',
            'related_user_name', 'object_id', 'object_type', 'metadata',
            'created_at'
        ]


class FriendSuggestionSerializer(serializers.Serializer):
    """Serializer for friend suggestions."""
    user_id = serializers.IntegerField()
    email = serializers.EmailField()
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    current_level = serializers.CharField()
    streak_days = serializers.IntegerField()
    total_xp = serializers.IntegerField()
    profile_photo = serializers.URLField()
    suggestion_reason = serializers.CharField()
    mutual_friends = serializers.IntegerField()
    common_interests = serializers.ListField()


class SocialStatsSerializer(serializers.Serializer):
    """Serializer for social statistics."""
    friends_count = serializers.IntegerField()
    groups_count = serializers.IntegerField()
    messages_sent = serializers.IntegerField()
    forum_posts = serializers.IntegerField()
    challenges_won = serializers.IntegerField()
    challenges_lost = serializers.IntegerField()
    current_rank = serializers.IntegerField()
    activity_score = serializers.IntegerField()
