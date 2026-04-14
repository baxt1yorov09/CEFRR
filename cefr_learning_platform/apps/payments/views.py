"""
Views for payments and subscription system.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Sum, Avg
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Subscription, Payment, PromoCode, PromoCodeUsage, CoinPackage,
    CoinPurchase, UserReferral, UserReferralReward, UserActivityLog,
    RevenueAnalytics, SubscriptionUsage
)
from .serializers import (
    SubscriptionSerializer, PaymentSerializer, PromoCodeSerializer,
    PromoCodeUsageSerializer, CoinPackageSerializer, CoinPurchaseSerializer,
    UserReferralSerializer, UserReferralRewardSerializer, UserActivityLogSerializer,
    RevenueAnalyticsSerializer, SubscriptionUsageSerializer,
    CreateSubscriptionSerializer, UpdateSubscriptionSerializer,
    PaymentMethodSerializer, BillingDetailsSerializer, CheckoutSerializer,
    ApplyPromoCodeSerializer, PurchaseCoinsSerializer, ReferralSerializer,
    SubscriptionStatsSerializer, PaymentStatsSerializer,
    CoinStatsSerializer, ReferralStatsSerializer
)


class SubscriptionView(generics.RetrieveUpdateAPIView):
    """Get or update user subscription."""
    serializer_class = SubscriptionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        subscription, created = Subscription.objects.get_or_create(
            user=self.request.user,
            defaults={
                'plan': 'free',
                'amount': 0,
                'start_date': timezone.now(),
                'end_date': None,
                'status': 'active'
            }
        )
        return subscription


class PaymentListView(generics.ListAPIView):
    """List user's payment history."""
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Payment.objects.filter(user=self.request.user).order_by('-created_at')


class PromoCodeListView(generics.ListAPIView):
    """List available promo codes."""
    serializer_class = PromoCodeSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return PromoCode.objects.filter(
            is_active=True,
            valid_from__lte=timezone.now(),
            valid_until__gte=timezone.now()
        ).order_by('-created_at')


class CoinPackageListView(generics.ListAPIView):
    """List available coin packages."""
    serializer_class = CoinPackageSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return CoinPackage.objects.filter(is_active=True).order_by('display_order')


class CoinPurchaseListView(generics.ListAPIView):
    """List user's coin purchases."""
    serializer_class = CoinPurchaseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return CoinPurchase.objects.filter(user=self.request.user).order_by('-created_at')


class UserReferralView(generics.RetrieveUpdateAPIView):
    """Get or update user referral."""
    serializer_class = UserReferralSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        referral, created = UserReferral.objects.get_or_create(
            referrer=self.request.user,
            defaults={
                'referral_code': self.generate_referral_code(),
                'referral_link': f"https://englishmaster.com/ref/{self.request.user.username}"
            }
        )
        return referral
    
    def generate_referral_code(self):
        """Generate unique referral code."""
        import random
        import string
        
        while True:
            code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
            if not UserReferral.objects.filter(referral_code=code).exists():
                return code


class SubscriptionUsageView(generics.RetrieveAPIView):
    """Get subscription usage information."""
    serializer_class = SubscriptionUsageSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        try:
            subscription = Subscription.objects.get(user=self.request.user)
            usage, created = SubscriptionUsage.objects.get_or_create(
                user=self.request.user,
                subscription=subscription,
                defaults={
                    'monthly_lesson_limit': self.get_plan_limits(subscription.plan)['lessons'],
                    'monthly_test_limit': self.get_plan_limits(subscription.plan)['tests'],
                    'monthly_ai_minutes_limit': self.get_plan_limits(subscription.plan)['ai_minutes'],
                    'monthly_storage_limit': self.get_plan_limits(subscription.plan)['storage']
                }
            )
            return usage
        except Subscription.DoesNotExist:
            return None
    
    def get_plan_limits(self, plan):
        """Get plan limits."""
        limits = {
            'free': {
                'lessons': 50,
                'tests': 3,
                'ai_minutes': 10,
                'storage': 1073741824  # 1GB
            },
            'premium_monthly': {
                'lessons': float('inf'),
                'tests': float('inf'),
                'ai_minutes': float('inf'),
                'storage': 10737418240  # 10GB
            },
            'premium_annual': {
                'lessons': float('inf'),
                'tests': float('inf'),
                'ai_minutes': float('inf'),
                'storage': 10737418240  # 10GB
            },
            'enterprise': {
                'lessons': float('inf'),
                'tests': float('inf'),
                'ai_minutes': float('inf'),
                'storage': 107374182400  # 100GB
            }
        }
        return limits.get(plan, limits['free'])


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def create_subscription(request):
    """Create new subscription."""
    serializer = CreateSubscriptionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    plan = serializer.validated_data['plan']
    payment_method = serializer.validated_data['payment_method']
    promo_code = serializer.validated_data.get('promo_code', '')
    auto_renew = serializer.validated_data['auto_renew']
    
    # Get plan pricing
    plan_pricing = get_plan_pricing(plan)
    
    # Apply promo code if provided
    discount_amount = 0
    if promo_code:
        try:
            promo = PromoCode.objects.get(code=promo_code.upper())
            if promo.is_valid():
                discount_amount = promo.get_discount_amount(plan_pricing['amount'])
                promo.use_code(request.user)
        except PromoCode.DoesNotExist:
            pass
    
    final_amount = plan_pricing['amount'] - discount_amount
    
    # Create payment record
    payment = Payment.objects.create(
        user=request.user,
        amount=final_amount,
        currency='USD',
        payment_method=payment_method,
        transaction_id=generate_transaction_id(),
        invoice_number=generate_invoice_number(),
        status='pending'
    )
    
    # Process payment (mock implementation)
    payment_success = process_payment(payment, payment_method)
    
    if payment_success:
        payment.mark_completed()
        
        # Create or update subscription
        subscription, created = Subscription.objects.update_or_create(
            user=request.user,
            defaults={
                'plan': plan,
                'amount': plan_pricing['amount'],
                'currency': 'USD',
                'billing_cycle': plan_pricing['billing_cycle'],
                'start_date': timezone.now(),
                'end_date': timezone.now() + timezone.timedelta(days=30 if plan_pricing['billing_cycle'] == 'monthly' else 365),
                'next_billing_date': timezone.now() + timezone.timedelta(days=30 if plan_pricing['billing_cycle'] == 'monthly' else 365),
                'auto_renew': auto_renew,
                'discount_code': promo_code if promo_code else '',
                'discount_amount': discount_amount,
                'status': 'active'
            }
        )
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='subscription_created',
            description=f'Subscribed to {plan} plan',
            object_type='subscription',
            object_id=subscription.id
        )
        
        return Response({
            'message': 'Subscription created successfully',
            'subscription': SubscriptionSerializer(subscription).data,
            'payment': PaymentSerializer(payment).data
        })
    else:
        payment.mark_failed('Payment processing failed')
        return Response(
            {'error': 'Payment failed'},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_subscription(request):
    """Update subscription (upgrade, downgrade, pause, resume, cancel)."""
    serializer = UpdateSubscriptionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    action = serializer.validated_data['action']
    
    try:
        subscription = Subscription.objects.get(user=request.user)
    except Subscription.DoesNotExist:
        return Response(
            {'error': 'No active subscription found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    if action == 'upgrade':
        target_plan = serializer.validated_data['target_plan']
        # Process upgrade logic
        subscription.plan = target_plan
        subscription.save()
        
    elif action == 'downgrade':
        target_plan = serializer.validated_data['target_plan']
        # Process downgrade logic
        subscription.plan = target_plan
        subscription.save()
        
    elif action == 'pause':
        pause_duration = serializer.validated_data['pause_duration']
        subscription.pause()
        
    elif action == 'resume':
        subscription.resume()
        
    elif action == 'cancel':
        cancellation_reason = serializer.validated_data['cancellation_reason']
        subscription.cancel()
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='subscription_cancelled',
            description=f'Cancelled subscription: {cancellation_reason}',
            object_type='subscription',
            object_id=subscription.id
        )
    
    return Response({
        'message': f'Subscription {action}d successfully',
        'subscription': SubscriptionSerializer(subscription).data
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def apply_promo_code(request):
    """Apply promo code to subscription."""
    serializer = ApplyPromoCodeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    code = serializer.validated_data['code']
    plan = serializer.validated_data['plan']
    billing_cycle = serializer.validated_data['billing_cycle']
    
    try:
        promo = PromoCode.objects.get(code=code)
        if not promo.is_valid():
            return Response(
                {'error': 'Promo code is invalid or expired'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        plan_pricing = get_plan_pricing(plan)
        discount_amount = promo.get_discount_amount(plan_pricing['amount'])
        final_amount = plan_pricing['amount'] - discount_amount
        
        return Response({
            'message': 'Promo code applied successfully',
            'discount_amount': discount_amount,
            'final_amount': final_amount,
            'savings_percentage': (discount_amount / plan_pricing['amount']) * 100
        })
        
    except PromoCode.DoesNotExist:
        return Response(
            {'error': 'Invalid promo code'},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def purchase_coins(request):
    """Purchase coin package."""
    serializer = PurchaseCoinsSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    package_id = serializer.validated_data['package_id']
    payment_method = serializer.validated_data['payment_method']
    
    try:
        package = CoinPackage.objects.get(id=package_id, is_active=True)
    except CoinPackage.DoesNotExist:
        return Response(
            {'error': 'Invalid coin package'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Create payment record
    payment = Payment.objects.create(
        user=request.user,
        amount=package.price,
        currency='USD',
        payment_method=payment_method['method_type'],
        transaction_id=generate_transaction_id(),
        invoice_number=generate_invoice_number(),
        status='pending'
    )
    
    # Process payment (mock implementation)
    payment_success = process_payment(payment, payment_method['method_type'])
    
    if payment_success:
        payment.mark_completed()
        
        # Create coin purchase record
        coin_purchase = CoinPurchase.objects.create(
            user=request.user,
            package=package,
            coins_purchased=package.coins_amount,
            bonus_coins=package.bonus_coins,
            amount_paid=package.price,
            payment=payment
        )
        
        # Add coins to user's gamification stats
        try:
            from apps.gamification.models import UserStats
            user_stats, created = UserStats.objects.get_or_create(user=request.user)
            user_stats.add_coins(coin_purchase.total_coins, f"Purchased {package.name}")
        except:
            pass
        
        # Log activity
        UserActivityLog.objects.create(
            user=request.user,
            activity_type='coins_purchased',
            description=f'Purchased {package.name}',
            object_type='coin_purchase',
            object_id=coin_purchase.id
        )
        
        return Response({
            'message': 'Coins purchased successfully',
            'purchase': CoinPurchaseSerializer(coin_purchase).data,
            'total_coins': coin_purchase.total_coins
        })
    else:
        payment.mark_failed('Payment processing failed')
        return Response(
            {'error': 'Payment failed'},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def subscription_stats(request):
    """Get subscription statistics for user."""
    user = request.user
    
    try:
        subscription = Subscription.objects.get(user=user)
    except Subscription.DoesNotExist:
        subscription = None
    
    # Calculate statistics
    total_payments = Payment.objects.filter(user=user, status='completed').count()
    total_spent = Payment.objects.filter(user=user, status='completed').aggregate(
        total=Sum('amount')
    )['total'] or 0
    
    coin_purchases = CoinPurchase.objects.filter(user=user).count()
    total_coins = CoinPurchase.objects.filter(user=user).aggregate(
        total=Sum('coins_purchased') + Sum('bonus_coins')
    )['total'] or 0
    
    data = {
        'current_plan': subscription.plan if subscription else 'free',
        'subscription_status': subscription.status if subscription else 'none',
        'days_remaining': subscription.days_remaining if subscription else None,
        'total_payments': total_payments,
        'total_spent': total_spent,
        'coin_purchases': coin_purchases,
        'total_coins_purchased': total_coins,
        'auto_renew_enabled': subscription.auto_renew if subscription else False
    }
    
    return Response(data)


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def admin_subscription_stats(request):
    """Get admin subscription statistics."""
    # Subscription statistics
    total_subscriptions = Subscription.objects.count()
    active_subscriptions = Subscription.objects.filter(status='active').count()
    
    this_month = timezone.now().replace(day=1)
    new_subscriptions = Subscription.objects.filter(created_at__gte=this_month).count()
    cancelled_subscriptions = Subscription.objects.filter(
        canceled_at__gte=this_month
    ).count()
    
    # Revenue statistics
    monthly_recurring_revenue = Subscription.objects.filter(
        status='active'
    ).aggregate(
        total=Sum('amount')
    )['total'] or 0
    
    # Payment statistics
    total_payments = Payment.objects.count()
    successful_payments = Payment.objects.filter(status='completed').count()
    failed_payments = Payment.objects.filter(status='failed').count()
    refunded_payments = Payment.objects.filter(status='refunded').count()
    
    total_revenue = Payment.objects.filter(status='completed').aggregate(
        total=Sum('amount')
    )['total'] or 0
    
    data = {
        'total_subscriptions': total_subscriptions,
        'active_subscriptions': active_subscriptions,
        'new_subscriptions_this_month': new_subscriptions,
        'cancelled_subscriptions_this_month': cancelled_subscriptions,
        'monthly_recurring_revenue': monthly_recurring_revenue,
        'total_payments': total_payments,
        'successful_payments': successful_payments,
        'failed_payments': failed_payments,
        'refunded_payments': refunded_payments,
        'total_revenue': total_revenue
    }
    
    return Response(data)


# Helper functions
def get_plan_pricing(plan):
    """Get plan pricing details."""
    pricing = {
        'free': {
            'amount': 0,
            'currency': 'USD',
            'billing_cycle': 'monthly'
        },
        'premium_monthly': {
            'amount': 9.99,
            'currency': 'USD',
            'billing_cycle': 'monthly'
        },
        'premium_annual': {
            'amount': 79.99,
            'currency': 'USD',
            'billing_cycle': 'yearly'
        },
        'enterprise': {
            'amount': 0,
            'currency': 'USD',
            'billing_cycle': 'yearly'
        }
    }
    return pricing.get(plan, pricing['free'])


def generate_transaction_id():
    """Generate unique transaction ID."""
    import uuid
    return f"txn_{uuid.uuid4().hex[:16]}"


def generate_invoice_number():
    """Generate unique invoice number."""
    import uuid
    return f"inv_{uuid.uuid4().hex[:12].upper()}"


def process_payment(payment, payment_method):
    """Process payment (mock implementation)."""
    # In a real implementation, this would integrate with payment gateways
    # For now, we'll simulate success
    import random
    return random.choice([True, True, True, False])  # 75% success rate
