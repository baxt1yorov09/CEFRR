"""
Models for social features - friends, chat, forums, groups, challenges.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Friendship(models.Model):
    """Friendship relationships between users."""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('declined', 'Declined'),
        ('blocked', 'Blocked'),
    ]
    
    from_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='friendships_sent')
    to_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='friendships_received')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    accepted_at = models.DateTimeField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'friendships'
        verbose_name = 'Friendship'
        verbose_name_plural = 'Friendships'
        unique_together = ['from_user', 'to_user']
        indexes = [
            models.Index(fields=['from_user', 'status']),
            models.Index(fields=['to_user', 'status']),
            models.Index(fields=['created_at']),
        ]
    
    def __str__(self):
        return f"{self.from_user.email} → {self.to_user.email} ({self.status})"
    
    def accept(self):
        """Accept friendship request."""
        self.status = 'accepted'
        self.accepted_at = timezone.now()
        self.save()
    
    def decline(self):
        """Decline friendship request."""
        self.status = 'declined'
        self.save()
    
    def block(self):
        """Block user."""
        self.status = 'blocked'
        self.save()


class Conversation(models.Model):
    """Chat conversations (private or group)."""
    CONVERSATION_TYPES = [
        ('private', 'Private Chat'),
        ('group', 'Group Chat'),
    ]
    
    conversation_type = models.CharField(max_length=20, choices=CONVERSATION_TYPES)
    participants = models.ManyToManyField(User, related_name='social_conversations')
    name = models.CharField(max_length=100, blank=True)  # For group chats
    description = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='conversation_avatars/', null=True, blank=True)
    
    # Group settings
    is_private = models.BooleanField(default=False)
    max_members = models.IntegerField(default=100)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    last_message_at = models.DateTimeField(auto_now=True)
    last_message_preview = models.CharField(max_length=200, blank=True)
    
    class Meta:
        db_table = 'conversations'
        verbose_name = 'Conversation'
        verbose_name_plural = 'Conversations'
        indexes = [
            models.Index(fields=['conversation_type']),
            models.Index(fields=['last_message_at']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-last_message_at']
    
    def __str__(self):
        if self.conversation_type == 'private':
            participants = self.participants.all()
            if len(participants) >= 2:
                return f"Chat: {participants[0].email} & {participants[1].email}"
        return f"Group: {self.name or 'Unnamed'}"
    
    def get_other_participant(self, user):
        """Get the other participant in a private chat."""
        if self.conversation_type == 'private':
            return self.participants.exclude(id=user.id).first()
        return None
    
    def is_participant(self, user):
        """Check if user is a participant."""
        return self.participants.filter(id=user.id).exists()


class ChatMessage(models.Model):
    """Chat messages."""
    MESSAGE_TYPES = [
        ('text', 'Text'),
        ('voice', 'Voice'),
        ('file', 'File'),
        ('image', 'Image'),
        ('lesson', 'Lesson Link'),
        ('challenge', 'Challenge'),
        ('study_invite', 'Study Invite'),
        ('system', 'System Message'),
    ]
    
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    message_type = models.CharField(max_length=20, choices=MESSAGE_TYPES, default='text')
    
    # Content
    text = models.TextField(blank=True)
    file = models.FileField(upload_to='chat_files/', null=True, blank=True)
    voice_duration = models.IntegerField(null=True, blank=True)  # seconds
    metadata = models.JSONField(default=dict, blank=True)  # For links, challenges, etc.
    
    # Status
    is_read = models.BooleanField(default=False)
    is_edited = models.BooleanField(default=False)
    is_deleted = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    read_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'chat_messages'
        verbose_name = 'Chat Message'
        verbose_name_plural = 'Chat Messages'
        indexes = [
            models.Index(fields=['conversation', 'created_at']),
            models.Index(fields=['sender', 'created_at']),
            models.Index(fields=['message_type']),
            models.Index(fields=['is_read']),
        ]
        ordering = ['created_at']
    
    def __str__(self):
        return f"{self.sender.email}: {self.text[:50]}..."
    
    def mark_as_read(self):
        """Mark message as read."""
        if not self.is_read:
            self.is_read = True
            self.read_at = timezone.now()
            self.save()


class StudyGroup(models.Model):
    """Study groups for collaborative learning."""
    name = models.CharField(max_length=100)
    description = models.TextField()
    
    # Group settings
    level = models.CharField(max_length=2, blank=True)  # CEFR level
    topic = models.CharField(max_length=100)  # "IELTS", "Book Club", etc.
    language = models.CharField(max_length=10, default='English')
    max_members = models.IntegerField(default=50)
    is_private = models.BooleanField(default=False)
    requires_approval = models.BooleanField(default=False)
    
    # Leadership
    admin = models.ForeignKey(User, on_delete=models.CASCADE, related_name='administered_groups')
    moderators = models.ManyToManyField(User, related_name='moderated_groups', blank=True)
    
    # Media
    avatar = models.ImageField(upload_to='group_avatars/', null=True, blank=True)
    banner = models.ImageField(upload_to='group_banners/', null=True, blank=True)
    
    # Statistics
    member_count = models.IntegerField(default=0)
    activity_score = models.IntegerField(default=0)
    
    # Relationships
    conversation = models.OneToOneField(Conversation, on_delete=models.CASCADE, null=True, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'study_groups'
        verbose_name = 'Study Group'
        verbose_name_plural = 'Study Groups'
        indexes = [
            models.Index(fields=['topic']),
            models.Index(fields=['level']),
            models.Index(fields=['is_private']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-activity_score', '-created_at']
    
    def __str__(self):
        return f"{self.name} ({self.member_count} members)"
    
    def update_member_count(self):
        """Update member count."""
        self.member_count = self.memberships.filter(status='active').count()
        self.save(update_fields=['member_count'])


class GroupMembership(models.Model):
    """Membership in study groups."""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('active', 'Active'),
        ('banned', 'Banned'),
        ('left', 'Left'),
    ]
    
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('moderator', 'Moderator'),
        ('member', 'Member'),
    ]
    
    group = models.ForeignKey(StudyGroup, on_delete=models.CASCADE, related_name='memberships')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='group_memberships')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='member')
    
    # Activity tracking
    last_active = models.DateTimeField(null=True, blank=True)
    message_count = models.IntegerField(default=0)
    contribution_score = models.IntegerField(default=0)
    
    # Timestamps
    joined_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'group_memberships'
        verbose_name = 'Group Membership'
        verbose_name_plural = 'Group Memberships'
        unique_together = ['group', 'user']
        indexes = [
            models.Index(fields=['group', 'status']),
            models.Index(fields=['user', 'status']),
            models.Index(fields=['role']),
        ]
    
    def __str__(self):
        return f"{self.user.email} in {self.group.name}"


class ForumCategory(models.Model):
    """Forum categories."""
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=50, blank=True)
    color = models.CharField(max_length=7, default='#007bff')
    
    # Permissions
    can_post = models.BooleanField(default=True)
    can_reply = models.BooleanField(default=True)
    min_level = models.CharField(max_length=2, blank=True)
    
    # Statistics
    post_count = models.IntegerField(default=0)
    member_count = models.IntegerField(default=0)
    
    # Ordering
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        db_table = 'forum_categories'
        verbose_name = 'Forum Category'
        verbose_name_plural = 'Forum Categories'
        ordering = ['order', 'name']
    
    def __str__(self):
        return self.name


class ForumPost(models.Model):
    """Forum posts."""
    category = models.ForeignKey(ForumCategory, on_delete=models.CASCADE, related_name='posts')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='forum_posts')
    
    # Content
    title = models.CharField(max_length=200)
    content = models.TextField()
    tags = models.JSONField(default=list, blank=True)
    
    # Media
    attachments = models.JSONField(default=list, blank=True)
    
    # Status
    is_pinned = models.BooleanField(default=False)
    is_locked = models.BooleanField(default=False)
    is_approved = models.BooleanField(default=True)
    
    # Statistics
    views_count = models.IntegerField(default=0)
    reply_count = models.IntegerField(default=0)
    upvotes = models.IntegerField(default=0)
    downvotes = models.IntegerField(default=0)
    
    # SEO
    slug = models.SlugField(max_length=200, unique=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_reply_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'forum_posts'
        verbose_name = 'Forum Post'
        verbose_name_plural = 'Forum Posts'
        indexes = [
            models.Index(fields=['category', '-created_at']),
            models.Index(fields=['author', '-created_at']),
            models.Index(fields=['is_pinned', '-created_at']),
            models.Index(fields=['-upvotes']),
            models.Index(fields=['-views_count']),
        ]
        ordering = ['-is_pinned', '-last_reply_at', '-created_at']
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = self.generate_slug()
        super().save(*args, **kwargs)
    
    def generate_slug(self):
        """Generate unique slug."""
        import re
        base_slug = re.sub(r'[^a-z0-9-]', '-', self.title.lower()).strip('-')
        slug = base_slug
        counter = 1
        
        while ForumPost.objects.filter(slug=slug).exists():
            slug = f"{base_slug}-{counter}"
            counter += 1
        
        return slug
    
    def get_vote_score(self):
        """Get vote score."""
        return self.upvotes - self.downvotes
    
    def update_reply_count(self):
        """Update reply count."""
        self.reply_count = self.replies.count()
        self.save(update_fields=['reply_count'])


class ForumReply(models.Model):
    """Forum post replies."""
    post = models.ForeignKey(ForumPost, on_delete=models.CASCADE, related_name='replies')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='forum_replies')
    
    # Content
    content = models.TextField()
    attachments = models.JSONField(default=list, blank=True)
    
    # Status
    is_best_answer = models.BooleanField(default=False)
    is_approved = models.BooleanField(default=True)
    
    # Statistics
    upvotes = models.IntegerField(default=0)
    downvotes = models.IntegerField(default=0)
    
    # Parent reply (for nested replies)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='children')
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'forum_replies'
        verbose_name = 'Forum Reply'
        verbose_name_plural = 'Forum Replies'
        indexes = [
            models.Index(fields=['post', 'created_at']),
            models.Index(fields=['author', '-created_at']),
            models.Index(fields=['is_best_answer']),
            models.Index(fields=['parent']),
        ]
        ordering = ['is_best_answer', 'created_at']
    
    def __str__(self):
        return f"Reply to {self.post.title} by {self.author.email}"
    
    def get_vote_score(self):
        """Get vote score."""
        return self.upvotes - self.downvotes


class Challenge(models.Model):
    """Learning challenges between users."""
    CHALLENGE_TYPES = [
        ('vocabulary', 'Vocabulary Race'),
        ('grammar', 'Grammar Quiz'),
        ('reading', 'Reading Speed'),
        ('speaking', 'Speaking Battle'),
        ('listening', 'Listening Test'),
        ('writing', 'Writing Contest'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('active', 'Active'),
        ('completed', 'Completed'),
        ('declined', 'Declined'),
        ('expired', 'Expired'),
    ]
    
    # Participants
    challenger = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges_sent')
    challenged = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges_received')
    
    # Challenge details
    challenge_type = models.CharField(max_length=20, choices=CHALLENGE_TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Configuration
    target_score = models.IntegerField(default=100)
    time_limit_minutes = models.IntegerField(default=30)
    difficulty = models.CharField(max_length=20, default='medium')
    
    # Results
    challenger_score = models.IntegerField(null=True, blank=True)
    challenged_score = models.IntegerField(null=True, blank=True)
    winner = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='challenges_won')
    
    # Metadata
    challenge_data = models.JSONField(default=dict, blank=True)  # Store challenge-specific data
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    accepted_at = models.DateTimeField(null=True, blank=True)
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'challenges'
        verbose_name = 'Challenge'
        verbose_name_plural = 'Challenges'
        indexes = [
            models.Index(fields=['challenger', 'status']),
            models.Index(fields=['challenged', 'status']),
            models.Index(fields=['challenge_type']),
            models.Index(fields=['status']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.challenger.email} vs {self.challenged.email} ({self.challenge_type})"
    
    def accept(self):
        """Accept challenge."""
        self.status = 'accepted'
        self.accepted_at = timezone.now()
        self.save()
    
    def decline(self):
        """Decline challenge."""
        self.status = 'declined'
        self.save()
    
    def start(self):
        """Start challenge."""
        self.status = 'active'
        self.started_at = timezone.now()
        self.save()
    
    def complete(self, challenger_score, challenged_score):
        """Complete challenge and determine winner."""
        self.challenger_score = challenger_score
        self.challenged_score = challenged_score
        self.status = 'completed'
        self.completed_at = timezone.now()
        
        # Determine winner
        if challenger_score > challenged_score:
            self.winner = self.challenger
        elif challenged_score > challenger_score:
            self.winner = self.challenged
        
        self.save()


class Leaderboard(models.Model):
    """Leaderboard entries."""
    LEADERBOARD_TYPES = [
        ('global', 'Global'),
        ('friends', 'Friends'),
        ('country', 'Country'),
        ('level', 'Level'),
        ('weekly', 'Weekly'),
        ('monthly', 'Monthly'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='social_leaderboard_entries')
    leaderboard_type = models.CharField(max_length=20, choices=LEADERBOARD_TYPES)
    
    # Metrics
    rank = models.IntegerField()
    score = models.IntegerField()
    metric_name = models.CharField(max_length=50)  # 'xp', 'streak', 'words_learned', etc.
    
    # Additional data
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    period_start = models.DateTimeField()
    period_end = models.DateTimeField()
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'social_leaderboards'
        verbose_name = 'Leaderboard'
        verbose_name_plural = 'Leaderboards'
        unique_together = ['user', 'leaderboard_type', 'metric_name', 'period_start', 'period_end']
        indexes = [
            models.Index(fields=['leaderboard_type', 'metric_name', 'rank']),
            models.Index(fields=['user', 'leaderboard_type']),
            models.Index(fields=['period_start', 'period_end']),
        ]
        ordering = ['leaderboard_type', 'metric_name', 'rank']
    
    def __str__(self):
        return f"{self.user.email} - {self.leaderboard_type} {self.metric_name} #{self.rank}"


class UserActivity(models.Model):
    """Track user social activities."""
    ACTIVITY_TYPES = [
        ('friend_request', 'Friend Request'),
        ('friend_accept', 'Friend Accepted'),
        ('message_sent', 'Message Sent'),
        ('group_joined', 'Group Joined'),
        ('forum_post', 'Forum Post'),
        ('forum_reply', 'Forum Reply'),
        ('challenge_sent', 'Challenge Sent'),
        ('challenge_completed', 'Challenge Completed'),
        ('achievement', 'Achievement'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='social_activities')
    activity_type = models.CharField(max_length=50, choices=ACTIVITY_TYPES)
    
    # Activity data
    description = models.CharField(max_length=200)
    related_user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='related_activities')
    object_id = models.IntegerField(null=True, blank=True)  # ID of related object
    object_type = models.CharField(max_length=50, blank=True)  # Type of related object
    
    # Metadata
    metadata = models.JSONField(default=dict, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'social_user_activities'
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
        indexes = [
            models.Index(fields=['user', '-created_at']),
            models.Index(fields=['activity_type', '-created_at']),
            models.Index(fields=['related_user', '-created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email}: {self.description}"
