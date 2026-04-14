"""
Views for social features app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum, F
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Friendship, Conversation, ChatMessage, StudyGroup, GroupMembership,
    ForumCategory, ForumPost, ForumReply, Challenge, Leaderboard, UserActivity
)
from .serializers import (
    FriendshipSerializer, FriendshipCreateSerializer, ConversationSerializer,
    ChatMessageSerializer, ChatMessageCreateSerializer, StudyGroupSerializer,
    StudyGroupCreateSerializer, GroupMembershipSerializer, ForumCategorySerializer,
    ForumPostSerializer, ForumPostCreateSerializer, ForumReplySerializer,
    ForumReplyCreateSerializer, ChallengeSerializer, ChallengeCreateSerializer,
    LeaderboardSerializer, UserActivitySerializer, FriendSuggestionSerializer,
    SocialStatsSerializer
)


class FriendshipListView(generics.ListAPIView):
    """List user's friendships."""
    serializer_class = FriendshipSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        # Get friendships where user is either sender or receiver
        return Friendship.objects.filter(
            Q(from_user=user) | Q(to_user=user),
            status='accepted'
        ).select_related('from_user', 'to_user')


class FriendshipRequestView(generics.GenericAPIView):
    """Send friend request."""
    serializer_class = FriendshipCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        to_user = serializer.validated_data['to_user']
        message = serializer.validated_data.get('message', '')
        
        # Check if friendship already exists
        existing = Friendship.objects.filter(
            Q(from_user=request.user, to_user=to_user) |
            Q(from_user=to_user, to_user=request.user)
        ).first()
        
        if existing:
            if existing.status == 'accepted':
                return Response(
                    {'error': 'You are already friends'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            elif existing.status == 'pending':
                return Response(
                    {'error': 'Friend request already sent'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # Create friendship request
        friendship = Friendship.objects.create(
            from_user=request.user,
            to_user=to_user,
            message=message,
            status='pending'
        )
        
        # Log activity
        UserActivity.objects.create(
            user=request.user,
            activity_type='friend_request',
            description=f"Sent friend request to {to_user.email}",
            related_user=to_user,
            object_id=friendship.id,
            object_type='friendship'
        )
        
        return Response(
            FriendshipSerializer(friendship, context={'request': request}).data,
            status=status.HTTP_201_CREATED
        )


class FriendshipRequestListView(generics.ListAPIView):
    """List pending friend requests."""
    serializer_class = FriendshipSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Friendship.objects.filter(
            to_user=self.request.user,
            status='pending'
        ).select_related('from_user', 'to_user')


class AcceptFriendRequestView(generics.GenericAPIView):
    """Accept friend request."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, friendship_id):
        try:
            friendship = Friendship.objects.get(
                id=friendship_id,
                to_user=request.user,
                status='pending'
            )
        except Friendship.DoesNotExist:
            return Response(
                {'error': 'Friend request not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        friendship.accept()
        
        # Log activity
        UserActivity.objects.create(
            user=request.user,
            activity_type='friend_accept',
            description=f"Accepted friend request from {friendship.from_user.email}",
            related_user=friendship.from_user,
            object_id=friendship.id,
            object_type='friendship'
        )
        
        return Response({
            'message': 'Friend request accepted',
            'friendship': FriendshipSerializer(friendship, context={'request': request}).data
        })


class DeclineFriendRequestView(generics.GenericAPIView):
    """Decline friend request."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, friendship_id):
        try:
            friendship = Friendship.objects.get(
                id=friendship_id,
                to_user=request.user,
                status='pending'
            )
        except Friendship.DoesNotExist:
            return Response(
                {'error': 'Friend request not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        friendship.decline()
        
        return Response({'message': 'Friend request declined'})


class ConversationListView(generics.ListAPIView):
    """List user's conversations."""
    serializer_class = ConversationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Conversation.objects.filter(
            participants=self.request.user
        ).select_related('conversation_type').prefetch_related('participants')


class ConversationDetailView(generics.RetrieveAPIView):
    """Get conversation details."""
    serializer_class = ConversationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Conversation.objects.filter(
            participants=self.request.user
        ).select_related('conversation_type').prefetch_related('participants')


class ChatMessageListView(generics.ListAPIView):
    """List messages in a conversation."""
    serializer_class = ChatMessageSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        conversation_id = self.kwargs['conversation_id']
        
        # Check if user is participant
        if not Conversation.objects.filter(
            id=conversation_id,
            participants=self.request.user
        ).exists():
            return ChatMessage.objects.none()
        
        return ChatMessage.objects.filter(
            conversation_id=conversation_id
        ).select_related('sender').order_by('created_at')


class SendMessageView(generics.CreateAPIView):
    """Send a message."""
    serializer_class = ChatMessageCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        conversation_id = self.kwargs['conversation_id']
        
        # Check if user is participant
        if not Conversation.objects.filter(
            id=conversation_id,
            participants=self.request.user
        ).exists():
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("You are not a participant in this conversation")
        
        # Create message
        message = serializer.save(
            conversation_id=conversation_id,
            sender=self.request.user
        )
        
        # Update conversation
        conversation = message.conversation
        conversation.last_message_at = message.created_at
        conversation.last_message_preview = message.text[:100]
        conversation.save()
        
        # Log activity
        UserActivity.objects.create(
            user=self.request.user,
            activity_type='message_sent',
            description=f"Sent message in {conversation.name or 'private chat'}",
            object_id=message.id,
            object_type='message'
        )
        
        return message


class MarkMessagesReadView(generics.GenericAPIView):
    """Mark messages as read."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, conversation_id):
        # Check if user is participant
        if not Conversation.objects.filter(
            id=conversation_id,
            participants=request.user
        ).exists():
            return Response(
                {'error': 'Not a participant in this conversation'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Mark unread messages as read
        unread_messages = ChatMessage.objects.filter(
            conversation_id=conversation_id,
            is_read=False,
            sender=~Q(request.user)
        )
        
        count = unread_messages.count()
        unread_messages.update(is_read=True, read_at=timezone.now())
        
        return Response({
            'message': f'Marked {count} messages as read'
        })


class StudyGroupListView(generics.ListAPIView):
    """List study groups."""
    serializer_class = StudyGroupSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = StudyGroup.objects.all()
        
        # Filter by user's groups
        my_groups = self.request.query_params.get('my_groups')
        if my_groups == 'true':
            queryset = queryset.filter(
                memberships__user=self.request.user,
                memberships__status='active'
            )
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by topic
        topic = self.request.query_params.get('topic')
        if topic:
            queryset = queryset.filter(topic__icontains=topic)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )
        
        return queryset.select_related('admin').prefetch_related('memberships')


class StudyGroupCreateView(generics.CreateAPIView):
    """Create a study group."""
    serializer_class = StudyGroupCreateSerializer
    permission_classes = [permissions.IsAuthenticated]


class StudyGroupDetailView(generics.RetrieveAPIView):
    """Get study group details."""
    serializer_class = StudyGroupSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return StudyGroup.objects.select_related('admin').prefetch_related('memberships')


class JoinStudyGroupView(generics.GenericAPIView):
    """Join a study group."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, group_id):
        try:
            group = StudyGroup.objects.get(id=group_id)
        except StudyGroup.DoesNotExist:
            return Response(
                {'error': 'Group not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if already a member
        if GroupMembership.objects.filter(
            group=group,
            user=request.user
        ).exists():
            return Response(
                {'error': 'Already a member of this group'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if group is full
        if group.member_count >= group.max_members:
            return Response(
                {'error': 'Group is full'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create membership
        membership = GroupMembership.objects.create(
            group=group,
            user=request.user,
            status='pending' if group.requires_approval else 'active'
        )
        
        # Add to conversation if approved
        if membership.status == 'active':
            group.conversation.participants.add(request.user)
            group.update_member_count()
            
            # Log activity
            UserActivity.objects.create(
                user=request.user,
                activity_type='group_joined',
                description=f"Joined study group '{group.name}'",
                object_id=group.id,
                object_type='study_group'
            )
        
        return Response({
            'message': 'Request sent successfully',
            'status': membership.status
        })


class ForumCategoryListView(generics.ListAPIView):
    """List forum categories."""
    serializer_class = ForumCategorySerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return ForumCategory.objects.filter(is_active=True).order_by('order')


class ForumPostListView(generics.ListAPIView):
    """List forum posts."""
    serializer_class = ForumPostSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = ForumPost.objects.filter(is_approved=True)
        
        # Filter by category
        category_id = self.request.query_params.get('category')
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        
        # Filter by tag
        tag = self.request.query_params.get('tag')
        if tag:
            queryset = queryset.filter(tags__contains=[tag])
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(content__icontains=search)
            )
        
        return queryset.select_related('category', 'author').prefetch_related('tags')


class ForumPostCreateView(generics.CreateAPIView):
    """Create a forum post."""
    serializer_class = ForumPostCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        post = serializer.save(author=self.request.user)
        
        # Update category post count
        category = post.category
        category.post_count += 1
        category.save()
        
        # Log activity
        UserActivity.objects.create(
            user=self.request.user,
            activity_type='forum_post',
            description=f"Created forum post '{post.title}'",
            object_id=post.id,
            object_type='forum_post'
        )
        
        return post


class ForumPostDetailView(generics.RetrieveAPIView):
    """Get forum post details."""
    serializer_class = ForumPostSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        post = get_object_or_404(ForumPost, slug=self.kwargs['slug'])
        
        # Increment view count
        post.views_count += 1
        post.save(update_fields=['views_count'])
        
        return post


class ForumReplyCreateView(generics.CreateAPIView):
    """Create a forum reply."""
    serializer_class = ForumReplyCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        reply = serializer.save(author=self.request.user)
        
        # Update post reply count and last reply time
        post = reply.post
        post.update_reply_count()
        post.last_reply_at = reply.created_at
        post.save()
        
        # Log activity
        UserActivity.objects.create(
            user=self.request.user,
            activity_type='forum_reply',
            description=f"Replied to forum post '{post.title}'",
            object_id=reply.id,
            object_type='forum_reply'
        )
        
        return reply


class ChallengeListView(generics.ListAPIView):
    """List user's challenges."""
    serializer_class = ChallengeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        return Challenge.objects.filter(
            Q(challenger=user) | Q(challenged=user)
        ).select_related('challenger', 'challenged').order_by('-created_at')


class ChallengeCreateView(generics.CreateAPIView):
    """Create a challenge."""
    serializer_class = ChallengeCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        challenge = serializer.save(challenger=self.request.user)
        
        # Set expiry time (24 hours from now)
        challenge.expires_at = timezone.now() + timezone.timedelta(hours=24)
        challenge.save()
        
        # Log activity
        UserActivity.objects.create(
            user=self.request.user,
            activity_type='challenge_sent',
            description=f"Sent {challenge.challenge_type} challenge to {challenge.challenged.email}",
            related_user=challenge.challenged,
            object_id=challenge.id,
            object_type='challenge'
        )
        
        return challenge


class AcceptChallengeView(generics.GenericAPIView):
    """Accept a challenge."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, challenge_id):
        try:
            challenge = Challenge.objects.get(
                id=challenge_id,
                challenged=request.user,
                status='pending'
            )
        except Challenge.DoesNotExist:
            return Response(
                {'error': 'Challenge not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        challenge.accept()
        challenge.start()
        
        return Response({
            'message': 'Challenge accepted',
            'challenge': ChallengeSerializer(challenge, context={'request': request}).data
        })


class DeclineChallengeView(generics.GenericAPIView):
    """Decline a challenge."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, challenge_id):
        try:
            challenge = Challenge.objects.get(
                id=challenge_id,
                challenged=request.user,
                status='pending'
            )
        except Challenge.DoesNotExist:
            return Response(
                {'error': 'Challenge not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        challenge.decline()
        
        return Response({'message': 'Challenge declined'})


class LeaderboardListView(generics.ListAPIView):
    """List leaderboard entries."""
    serializer_class = LeaderboardSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        leaderboard_type = self.request.query_params.get('type', 'global')
        metric = self.request.query_params.get('metric', 'xp')
        
        queryset = Leaderboard.objects.filter(
            leaderboard_type=leaderboard_type,
            metric_name=metric
        ).select_related('user').order_by('rank')[:100]
        
        return queryset


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def friend_suggestions(request):
    """Get friend suggestions."""
    user = request.user
    
    # Get users who are not friends with current user
    existing_friends = Friendship.objects.filter(
        Q(from_user=user) | Q(to_user=user),
        status='accepted'
    ).values_list('from_user_id', 'to_user_id')
    
    friend_ids = set()
    for from_id, to_id in existing_friends:
        friend_ids.add(from_id)
        friend_ids.add(to_id)
    
    # Get potential friends
    from apps.accounts.models import User
    potential_friends = User.objects.exclude(
        id=user.id
    ).exclude(
        id__in=friend_ids
    ).annotate(
        mutual_friends=Count(
            'friendships_sent',
            filter=Q(friendships_sent__to_user_id__in=friend_ids)
        )
    ).order_by('-mutual_friends')[:10]
    
    suggestions = []
    for potential in potential_friends:
        # Calculate suggestion score based on various factors
        score = 0
        reasons = []
        
        # Same level
        if getattr(potential, 'current_level', None) == getattr(user, 'current_level', None):
            score += 10
            reasons.append('Same CEFR level')
        
        # Mutual friends
        if potential.mutual_friends > 0:
            score += potential.mutual_friends * 5
            reasons.append(f'{potential.mutual_friends} mutual friends')
        
        # Same country (if available)
        if (hasattr(potential, 'country') and hasattr(user, 'country') and
            potential.country == user.country):
            score += 8
            reasons.append('Same country')
        
        suggestions.append({
            'user_id': potential.id,
            'email': potential.email,
            'first_name': getattr(potential, 'first_name', ''),
            'last_name': getattr(potential, 'last_name', ''),
            'current_level': getattr(potential, 'current_level', ''),
            'streak_days': getattr(potential, 'current_streak', 0),
            'total_xp': getattr(potential, 'total_xp', 0),
            'profile_photo': getattr(potential, 'profile_photo', None),
            'suggestion_reason': ', '.join(reasons) if reasons else 'Active learner',
            'mutual_friends': potential.mutual_friends,
            'common_interests': []  # Would need to implement interest tracking
        })
    
    serializer = FriendSuggestionSerializer(suggestions, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def social_stats(request):
    """Get user's social statistics."""
    user = request.user
    
    # Calculate statistics
    friends_count = Friendship.objects.filter(
        Q(from_user=user) | Q(to_user=user),
        status='accepted'
    ).count()
    
    groups_count = GroupMembership.objects.filter(
        user=user,
        status='active'
    ).count()
    
    messages_sent = ChatMessage.objects.filter(sender=user).count()
    
    forum_posts = ForumPost.objects.filter(author=user).count()
    
    challenges_won = Challenge.objects.filter(winner=user).count()
    challenges_lost = Challenge.objects.filter(
        Q(challenger=user) | Q(challenged=user),
        status='completed'
    ).exclude(winner=user).count()
    
    # Get current rank from leaderboard
    current_rank = Leaderboard.objects.filter(
        user=user,
        leaderboard_type='global',
        metric_name='xp'
    ).first()
    
    # Calculate activity score
    activity_score = UserActivity.objects.filter(
        user=user,
        created_at__gte=timezone.now() - timezone.timedelta(days=30)
    ).count()
    
    data = {
        'friends_count': friends_count,
        'groups_count': groups_count,
        'messages_sent': messages_sent,
        'forum_posts': forum_posts,
        'challenges_won': challenges_won,
        'challenges_lost': challenges_lost,
        'current_rank': current_rank.rank if current_rank else None,
        'activity_score': activity_score
    }
    
    serializer = SocialStatsSerializer(data)
    return Response(serializer.data)
