"""
Admin configuration for social app.
"""
from django.contrib import admin
from .models import (
    Friendship, Conversation, ChatMessage, StudyGroup, GroupMembership,
    ForumCategory, ForumPost, ForumReply, Challenge, Leaderboard, UserActivity
)


@admin.register(Friendship)
class FriendshipAdmin(admin.ModelAdmin):
    """Friendship admin."""
    list_display = ['from_user', 'to_user', 'status', 'created_at', 'accepted_at']
    list_filter = ['status', 'created_at']
    search_fields = ['from_user__email', 'to_user__email']
    raw_id_fields = ['from_user', 'to_user']
    date_hierarchy = 'created_at'


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    """Conversation admin."""
    list_display = ['id', 'conversation_type', 'name', 'is_private', 'participant_count', 'last_message_at']
    list_filter = ['conversation_type', 'is_private', 'created_at']
    search_fields = ['name']
    filter_horizontal = ['participants']  # This is correct - participants is ManyToMany
    date_hierarchy = 'last_message_at'
    
    def participant_count(self, obj):
        return obj.participants.count()


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    """Chat Message admin."""
    list_display = ['conversation', 'sender', 'message_type', 'is_read', 'created_at']
    list_filter = ['message_type', 'is_read', 'created_at']
    search_fields = ['sender__email', 'text']
    raw_id_fields = ['conversation', 'sender']
    date_hierarchy = 'created_at'


@admin.register(StudyGroup)
class StudyGroupAdmin(admin.ModelAdmin):
    """Study Group admin."""
    list_display = ['name', 'topic', 'level', 'admin', 'member_count', 'is_private', 'created_at']
    list_filter = ['level', 'topic', 'is_private', 'created_at']
    search_fields = ['name', 'description', 'topic']
    raw_id_fields = ['admin', 'conversation']
    date_hierarchy = 'created_at'


@admin.register(GroupMembership)
class GroupMembershipAdmin(admin.ModelAdmin):
    """Group Membership admin."""
    list_display = ['group', 'user', 'status', 'role', 'joined_at']
    list_filter = ['status', 'role', 'joined_at']
    search_fields = ['group__name', 'user__email']
    raw_id_fields = ['group', 'user']
    date_hierarchy = 'joined_at'


@admin.register(ForumCategory)
class ForumCategoryAdmin(admin.ModelAdmin):
    """Forum Category admin."""
    list_display = ['name', 'post_count', 'member_count', 'order', 'is_active']
    list_filter = ['is_active']
    search_fields = ['name', 'description']
    list_editable = ['order', 'is_active']


@admin.register(ForumPost)
class ForumPostAdmin(admin.ModelAdmin):
    """Forum Post admin."""
    list_display = ['title', 'category', 'author', 'is_pinned', 'is_approved', 'views_count', 'reply_count', 'created_at']
    list_filter = ['category', 'is_pinned', 'is_locked', 'is_approved', 'created_at']
    search_fields = ['title', 'content', 'author__email']
    raw_id_fields = ['category', 'author']
    date_hierarchy = 'created_at'
    
    # filter_horizontal = ['tags']  # tags might not be ManyToMany, check model


@admin.register(ForumReply)
class ForumReplyAdmin(admin.ModelAdmin):
    """Forum Reply admin."""
    list_display = ['post', 'author', 'is_best_answer', 'is_approved', 'upvotes', 'created_at']
    list_filter = ['is_best_answer', 'is_approved', 'created_at']
    search_fields = ['content', 'author__email', 'post__title']
    raw_id_fields = ['post', 'author', 'parent']
    date_hierarchy = 'created_at'


@admin.register(Challenge)
class ChallengeAdmin(admin.ModelAdmin):
    """Challenge admin."""
    list_display = ['challenger', 'challenged', 'challenge_type', 'status', 'winner', 'created_at']
    list_filter = ['challenge_type', 'status', 'created_at']
    search_fields = ['challenger__email', 'challenged__email']
    raw_id_fields = ['challenger', 'challenged', 'winner']
    date_hierarchy = 'created_at'


@admin.register(Leaderboard)
class LeaderboardAdmin(admin.ModelAdmin):
    """Leaderboard admin."""
    list_display = ['user', 'leaderboard_type', 'metric_name', 'rank', 'score', 'period_start', 'period_end']
    list_filter = ['leaderboard_type', 'metric_name', 'period_start', 'period_end']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'period_start'


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    """User Activity admin."""
    list_display = ['user', 'activity_type', 'description', 'related_user', 'created_at']
    list_filter = ['activity_type', 'created_at']
    search_fields = ['user__email', 'description', 'related_user__email']
    raw_id_fields = ['user', 'related_user']
    date_hierarchy = 'created_at'
