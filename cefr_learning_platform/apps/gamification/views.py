"""
Views for gamification app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum, F, Window
from django.db.models.functions import Rank, RowNumber
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    UserStats, Badge, UserBadge, DailyGoal, CoinTransaction,
    XPTransaction, Leaderboard, Reward, UserRewardPurchase, StreakFreeze
)
from .serializers import (
    UserStatsSerializer, BadgeSerializer, UserBadgeSerializer, DailyGoalSerializer,
    CoinTransactionSerializer, XPTransactionSerializer, LeaderboardSerializer,
    RewardSerializer, UserRewardPurchaseSerializer, RewardPurchaseSerializer,
    StreakFreezeSerializer, GamificationStatsSerializer, LeaderboardStatsSerializer,
    BadgeProgressSerializer, DailyGoalsUpdateSerializer, CoinTransferSerializer
)


class UserStatsView(generics.RetrieveAPIView):
    """Get user's gamification statistics."""
    serializer_class = UserStatsSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        stats, created = UserStats.objects.get_or_create(user=self.request.user)
        return stats


class BadgeListView(generics.ListAPIView):
    """List all available badges."""
    serializer_class = BadgeSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = Badge.objects.filter(is_active=True)
        
        # Filter by category
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        
        # Filter by rarity
        rarity = self.request.query_params.get('rarity')
        if rarity:
            queryset = queryset.filter(rarity=rarity)
        
        # Show only earned badges
        earned_only = self.request.query_params.get('earned_only')
        if earned_only == 'true':
            user_badges = UserBadge.objects.filter(user=self.request.user).values_list('badge_id')
            queryset = queryset.filter(id__in=user_badges)
        
        return queryset.order_by('category', 'rarity', 'name')


class UserBadgeListView(generics.ListAPIView):
    """List user's earned badges."""
    serializer_class = UserBadgeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserBadge.objects.filter(user=self.request.user).select_related('badge')


class DailyGoalView(generics.RetrieveUpdateAPIView):
    """Get or update daily goals."""
    serializer_class = DailyGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        today = timezone.now().date()
        goal, created = DailyGoal.objects.get_or_create(
            user=self.request.user,
            date=today
        )
        return goal


class UpdateDailyGoalProgressView(generics.GenericAPIView):
    """Update daily goal progress."""
    serializer_class = DailyGoalsUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        goal_type = serializer.validated_data['goal_type']
        amount = serializer.validated_data['amount']
        
        # Get or create today's goal
        today = timezone.now().date()
        goal, created = DailyGoal.objects.get_or_create(
            user=request.user,
            date=today
        )
        
        # Update progress
        goal.update_progress(goal_type, amount)
        
        return Response({
            'message': f'Updated {goal_type} progress by {amount}',
            'goal': DailyGoalSerializer(goal).data
        })


class CoinTransactionListView(generics.ListAPIView):
    """List user's coin transactions."""
    serializer_class = CoinTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = CoinTransaction.objects.filter(user=self.request.user)
        
        # Filter by transaction type
        transaction_type = self.request.query_params.get('type')
        if transaction_type:
            queryset = queryset.filter(transaction_type=transaction_type)
        
        return queryset.order_by('-created_at')


class XPTransactionListView(generics.ListAPIView):
    """List user's XP transactions."""
    serializer_class = XPTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return XPTransaction.objects.filter(user=self.request.user).order_by('-created_at')


class LeaderboardView(generics.ListAPIView):
    """List leaderboard entries."""
    serializer_class = LeaderboardSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        leaderboard_type = self.request.query_params.get('type', 'all_time')
        metric = self.request.query_params.get('metric', 'xp')
        
        # Get current period based on type
        now = timezone.now()
        if leaderboard_type == 'daily':
            period_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
            period_end = period_start + timezone.timedelta(days=1)
        elif leaderboard_type == 'weekly':
            period_start = now - timezone.timedelta(days=now.weekday())
            period_start = period_start.replace(hour=0, minute=0, second=0, microsecond=0)
            period_end = period_start + timezone.timedelta(days=7)
        elif leaderboard_type == 'monthly':
            period_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
            period_end = period_start + timezone.timedelta(days=32)
        else:  # all_time
            period_start = timezone.datetime(2020, 1, 1, tzinfo=timezone.get_current_timezone())
            period_end = now + timezone.timedelta(days=1)
        
        queryset = Leaderboard.objects.filter(
            leaderboard_type=leaderboard_type,
            metric=metric,
            period_start=period_start,
            period_end=period_end
        ).select_related('user').order_by('rank')[:100]
        
        return queryset


class RewardListView(generics.ListAPIView):
    """List available rewards."""
    serializer_class = RewardSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = Reward.objects.filter(is_active=True)
        
        # Filter by type
        reward_type = self.request.query_params.get('type')
        if reward_type:
            queryset = queryset.filter(reward_type=reward_type)
        
        # Show only affordable rewards
        affordable_only = self.request.query_params.get('affordable_only')
        if affordable_only == 'true':
            stats = getattr(self.request.user, 'gamification_stats', None)
            if stats:
                queryset = queryset.filter(coin_cost__lte=stats.current_coins)
        
        # Show featured first
        queryset = queryset.order_by('-is_featured', 'coin_cost')
        
        return queryset


class PurchaseRewardView(generics.GenericAPIView):
    """Purchase a reward with coins."""
    serializer_class = RewardPurchaseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        reward_id = serializer.validated_data['reward_id']
        
        try:
            reward = Reward.objects.get(id=reward_id, is_active=True)
        except Reward.DoesNotExist:
            return Response(
                {'error': 'Reward not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get user stats
        stats, created = UserStats.objects.get_or_create(user=request.user)
        
        # Check if user can afford
        if stats.current_coins < reward.coin_cost:
            return Response(
                {'error': 'Insufficient coins'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check purchase limits
        if reward.max_purchases:
            purchase_count = UserRewardPurchase.objects.filter(
                user=request.user,
                reward=reward
            ).count()
            
            if purchase_count >= reward.max_purchases:
                return Response(
                    {'error': 'Maximum purchases reached'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # Process purchase
        if stats.spend_coins(reward.coin_cost, f"Purchased {reward.name}"):
            # Create purchase record
            purchase = UserRewardPurchase.objects.create(
                user=request.user,
                reward=reward,
                coins_spent=reward.coin_cost,
                expires_at=timezone.now() + timezone.timedelta(days=reward.duration_days) if reward.duration_days else None
            )
            
            # Apply reward effects
            self.apply_reward_effects(request.user, reward, purchase)
            
            return Response({
                'message': 'Reward purchased successfully',
                'purchase': UserRewardPurchaseSerializer(purchase).data,
                'remaining_coins': stats.current_coins
            })
        
        return Response(
            {'error': 'Purchase failed'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    def apply_reward_effects(self, user, reward, purchase):
        """Apply the effects of a purchased reward."""
        unlocks = reward.unlocks
        
        # Handle different reward types
        if reward.reward_type == 'customization':
            # Apply customization effects
            if unlocks.get('profile_theme'):
                user.profile_theme = unlocks['profile_theme']
                user.save(update_fields=['profile_theme'])
        
        elif reward.reward_type == 'feature':
            # Apply feature unlocks
            if unlocks.get('remove_ads'):
                user.ads_removed = True
                if purchase.expires_at:
                    user.ads_removed_until = purchase.expires_at
                else:
                    user.ads_removed_permanently = True
                user.save(update_fields=['ads_removed', 'ads_removed_until', 'ads_removed_permanently'])


class UserRewardPurchaseListView(generics.ListAPIView):
    """List user's reward purchases."""
    serializer_class = UserRewardPurchaseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserRewardPurchase.objects.filter(
            user=self.request.user
        ).select_related('reward').order_by('-purchased_at')


class StreakFreezeListView(generics.ListAPIView):
    """List user's streak freezes."""
    serializer_class = StreakFreezeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return StreakFreeze.objects.filter(
            user=self.request.user
        ).order_by('-freeze_date')


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def gamification_stats(request):
    """Get comprehensive gamification statistics."""
    user = request.user
    
    # Get or create user stats
    stats, created = UserStats.objects.get_or_create(user=user)
    
    # Get badge counts
    total_badges = Badge.objects.filter(is_active=True).count()
    earned_badges = UserBadge.objects.filter(user=user).count()
    
    # Get today's earnings
    today = timezone.now().date()
    coins_today = CoinTransaction.objects.filter(
        user=user,
        created_at__date=today,
        transaction_type='earn'
    ).aggregate(total=Sum('amount'))['total'] or 0
    
    xp_today = XPTransaction.objects.filter(
        user=user,
        created_at__date=today
    ).aggregate(total=Sum('amount'))['total'] or 0
    
    # Get daily goals completion
    daily_goal = DailyGoal.objects.filter(
        user=user,
        date=today
    ).first()
    
    daily_goals_completed = daily_goal.is_completed if daily_goal else False
    
    # Get weekly goals completion
    week_start = today - timezone.timedelta(days=today.weekday())
    weekly_goals = DailyGoal.objects.filter(
        user=user,
        date__gte=week_start,
        date__lte=today
    ).aggregate(completed=Count('id', filter=Q(is_completed=True)))
    
    weekly_goals_completed = weekly_goals['completed'] or 0
    
    data = {
        'total_xp': stats.total_xp,
        'current_level': stats.current_level,
        'current_coins': stats.current_coins,
        'current_streak': stats.current_streak,
        'longest_streak': stats.longest_streak,
        'total_active_days': stats.total_active_days,
        'badges_earned': earned_badges,
        'total_badges_available': total_badges,
        'global_rank': stats.global_rank,
        'country_rank': stats.country_rank,
        'level_rank': stats.level_rank,
        'lessons_completed': stats.lessons_completed,
        'tests_passed': stats.tests_passed,
        'words_learned': stats.words_learned,
        'coins_earned_today': coins_today,
        'xp_earned_today': xp_today,
        'daily_goals_completed': daily_goals_completed,
        'weekly_goals_completed': weekly_goals_completed
    }
    
    serializer = GamificationStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def leaderboard_stats(request):
    """Get detailed leaderboard statistics."""
    user = request.user
    stats, created = UserStats.objects.get_or_create(user=user)
    
    # Get current leaderboard position
    current_entry = Leaderboard.objects.filter(
        user=user,
        leaderboard_type='all_time',
        metric='xp'
    ).first()
    
    if not current_entry:
        return Response({'error': 'Not ranked yet'}, status=status.HTTP_404_NOT_FOUND)
    
    # Calculate statistics
    total_users = Leaderboard.objects.filter(
        leaderboard_type='all_time',
        metric='xp'
    ).count()
    
    users_above = current_entry.rank - 1
    users_below = total_users - current_entry.rank
    
    rank_percentage = (users_above / total_users * 100) if total_users > 0 else 0
    
    # Get rank changes
    now = timezone.now()
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    week_start = today_start - timezone.timedelta(days=today_start.weekday())
    
    today_rank = Leaderboard.objects.filter(
        user=user,
        leaderboard_type='daily',
        metric='xp',
        period_start=today_start
    ).first()
    
    week_rank = Leaderboard.objects.filter(
        user=user,
        leaderboard_type='weekly',
        metric='xp',
        period_start=week_start
    ).first()
    
    rank_change_today = 0
    rank_change_week = 0
    
    if today_rank and current_entry.previous_rank:
        rank_change_today = current_entry.previous_rank - today_rank.rank
    
    if week_rank:
        rank_change_week = current_entry.rank - week_rank.rank
    
    # Check if in top 10
    top_10_percentage = current_entry.rank <= 10
    
    data = {
        'current_rank': current_entry.rank,
        'total_users': total_users,
        'rank_percentage': round(rank_percentage, 2),
        'users_above': users_above,
        'users_below': users_below,
        'rank_change_today': rank_change_today,
        'rank_change_week': rank_change_week,
        'top_10_percentage': top_10_percentage
    }
    
    serializer = LeaderboardStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def badge_progress(request):
    """Get progress towards next badges."""
    user = request.user
    stats, created = UserStats.objects.get_or_create(user=user)
    
    # Get all badges user hasn't earned yet
    earned_badge_ids = UserBadge.objects.filter(user=user).values_list('badge_id', flat=True)
    available_badges = Badge.objects.filter(is_active=True).exclude(id__in=earned_badge_ids)
    
    progress_data = []
    
    for badge in available_badges:
        current_value = 0
        required_value = badge.requirement_value
        progress_percentage = 0
        next_milestone = ""
        estimated_completion = ""
        
        # Calculate progress based on requirement type
        if badge.requirement_type == 'lessons':
            current_value = stats.lessons_completed
        elif badge.requirement_type == 'tests':
            current_value = stats.tests_passed
        elif badge.requirement_type == 'words':
            current_value = stats.words_learned
        elif badge.requirement_type == 'streak':
            current_value = stats.current_streak
        elif badge.requirement_type == 'level':
            current_value = stats.current_level
        elif badge.requirement_type == 'study_minutes':
            current_value = stats.total_study_minutes
        
        # Calculate percentage
        if required_value > 0:
            progress_percentage = min(100, (current_value / required_value) * 100)
        
        # Determine next milestone
        if current_value < required_value:
            remaining = required_value - current_value
            next_milestone = f"{remaining} more needed"
            
            # Estimate completion (simplified)
            if badge.requirement_type == 'lessons' and stats.lessons_completed > 0:
                days_needed = remaining // 1  # Assume 1 lesson per day
                estimated_completion = f"~{days_needed} days"
        
        progress_data.append({
            'badge_code': badge.code,
            'badge_name': badge.name,
            'badge_icon': badge.icon,
            'is_earned': False,
            'progress_percentage': round(progress_percentage, 1),
            'current_value': current_value,
            'required_value': required_value,
            'next_milestone': next_milestone,
            'estimated_completion': estimated_completion
        })
    
    # Sort by progress percentage (closest to completion first)
    progress_data.sort(key=lambda x: x['progress_percentage'], reverse=True)
    
    serializer = BadgeProgressSerializer(progress_data, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def transfer_coins(request):
    """Transfer coins to another user."""
    serializer = CoinTransferSerializer(data=request.data, context={'request': request})
    serializer.is_valid(raise_exception=True)
    
    recipient_email = serializer.validated_data['recipient_email']
    amount = serializer.validated_data['amount']
    message = serializer.validated_data.get('message', 'Coin transfer')
    
    # Get recipient
    from django.contrib.auth import get_user_model
    User = get_user_model()
    
    try:
        recipient = User.objects.get(email=recipient_email)
    except User.DoesNotExist:
        return Response(
            {'error': 'Recipient not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Get sender stats
    sender_stats, created = UserStats.objects.get_or_create(user=request.user)
    recipient_stats, created = UserStats.objects.get_or_create(user=recipient)
    
    # Process transfer
    if sender_stats.spend_coins(amount, f"Transfer to {recipient_email}"):
        recipient_stats.add_coins(amount, f"Transfer from {request.user.email}: {message}")
        
        return Response({
            'message': f'Successfully transferred {amount} coins to {recipient_email}',
            'remaining_coins': sender_stats.current_coins
        })
    
    return Response(
        {'error': 'Transfer failed'},
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def use_streak_freeze(request):
    """Use a streak freeze."""
    # Check if user has streak freezes available
    stats, created = UserStats.objects.get_or_create(user=request.user)
    
    if stats.streak_freeze_count <= 0:
        return Response(
            {'error': 'No streak freezes available'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Use streak freeze for today
    today = timezone.now().date()
    
    # Check if already has freeze for today
    if StreakFreeze.objects.filter(user=request.user, freeze_date=today).exists():
        return Response(
            {'error': 'Streak freeze already used for today'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Create streak freeze
    StreakFreeze.objects.create(
        user=request.user,
        freeze_date=today,
        source='manual'
    )
    
    stats.streak_freeze_count -= 1
    stats.save(update_fields=['streak_freeze_count'])
    
    return Response({
        'message': 'Streak freeze used successfully',
        'remaining_freezes': stats.streak_freeze_count
    })
