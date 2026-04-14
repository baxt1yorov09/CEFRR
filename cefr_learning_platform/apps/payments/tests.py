"""
Tests for payments and subscription system.
"""
from django.test import TestCase
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .models import (
    Subscription, Payment, PromoCode, PromoCodeUsage, CoinPackage,
    CoinPurchase, UserReferral, UserReferralReward, UserActivityLog,
    RevenueAnalytics, SubscriptionUsage
)

User = get_user_model()


class SubscriptionModelTest(TestCase):
    """Test Subscription model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.subscription = Subscription.objects.create(
            user=self.user,
            plan='premium_monthly',
            amount=9.99,
            start_date=timezone.now(),
            end_date=timezone.now() + timezone.timedelta(days=30)
        )
    
    def test_subscription_creation(self):
        """Test subscription creation."""
        self.assertEqual(self.subscription.user, self.user)
        self.assertEqual(self.subscription.plan, 'premium_monthly')
        self.assertEqual(self.subscription.amount, 9.99)
        self.assertEqual(self.subscription.status, 'active')
    
    def test_is_active_property(self):
        """Test is_active property."""
        self.assertTrue(self.subscription.is_active)
        
        # Test expired subscription
        self.subscription.end_date = timezone.now() - timezone.timedelta(days=1)
        self.subscription.save()
        self.assertFalse(self.subscription.is_active)
    
    def test_days_remaining_property(self):
        """Test days_remaining property."""
        self.subscription.end_date = timezone.now() + timezone.timedelta(days=15)
        self.subscription.save()
        self.assertEqual(self.subscription.days_remaining, 15)
    
    def test_activate_trial(self):
        """Test trial activation."""
        self.subscription.activate_trial(days=14)
        self.assertTrue(self.subscription.is_trial)
        self.assertIsNotNone(self.subscription.trial_end_date)
    
    def test_cancel_subscription(self):
        """Test subscription cancellation."""
        self.subscription.cancel()
        self.assertEqual(self.subscription.status, 'canceled')
        self.assertFalse(self.subscription.auto_renew)
        self.assertIsNotNone(self.subscription.canceled_at)
    
    def test_pause_subscription(self):
        """Test subscription pause."""
        self.subscription.pause()
        self.assertEqual(self.subscription.status, 'paused')
        self.assertFalse(self.subscription.auto_renew)
    
    def test_resume_subscription(self):
        """Test subscription resume."""
        self.subscription.status = 'paused'
        self.subscription.auto_renew = False
        self.subscription.save()
        
        self.subscription.resume()
        self.assertEqual(self.subscription.status, 'active')
        self.assertTrue(self.subscription.auto_renew)


class PaymentModelTest(TestCase):
    """Test Payment model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.payment = Payment.objects.create(
            user=self.user,
            amount=9.99,
            payment_method='card',
            transaction_id='txn_123456',
            invoice_number='inv_123456'
        )
    
    def test_payment_creation(self):
        """Test payment creation."""
        self.assertEqual(self.payment.user, self.user)
        self.assertEqual(self.payment.amount, 9.99)
        self.assertEqual(self.payment.status, 'pending')
    
    def test_mark_completed(self):
        """Test marking payment as completed."""
        self.payment.mark_completed()
        self.assertEqual(self.payment.status, 'completed')
    
    def test_mark_failed(self):
        """Test marking payment as failed."""
        self.payment.mark_failed('Insufficient funds')
        self.assertEqual(self.payment.status, 'failed')
        self.assertEqual(self.payment.gateway_response['error'], 'Insufficient funds')


class PromoCodeModelTest(TestCase):
    """Test PromoCode model."""
    
    def setUp(self):
        self.promo = PromoCode.objects.create(
            code='SAVE20',
            description='20% discount',
            discount_type='percentage',
            discount_value=20,
            valid_from=timezone.now(),
            valid_until=timezone.now() + timezone.timedelta(days=30)
        )
    
    def test_promo_code_creation(self):
        """Test promo code creation."""
        self.assertEqual(self.promo.code, 'SAVE20')
        self.assertEqual(self.promo.discount_type, 'percentage')
        self.assertEqual(self.promo.discount_value, 20)
    
    def test_is_valid(self):
        """Test promo code validity."""
        self.assertTrue(self.promo.is_valid)
        
        # Test expired code
        self.promo.valid_until = timezone.now() - timezone.timedelta(days=1)
        self.promo.save()
        self.assertFalse(self.promo.is_valid)
    
    def test_get_discount_amount(self):
        """Test discount amount calculation."""
        # Percentage discount
        amount = self.promo.get_discount_amount(100)
        self.assertEqual(amount, 20)
        
        # Fixed discount
        self.promo.discount_type = 'fixed'
        self.promo.discount_value = 15
        self.promo.save()
        amount = self.promo.get_discount_amount(100)
        self.assertEqual(amount, 15)


class CoinPackageModelTest(TestCase):
    """Test CoinPackage model."""
    
    def setUp(self):
        self.package = CoinPackage.objects.create(
            name='Starter Pack',
            coins_amount=500,
            bonus_coins=100,
            price=4.99
        )
    
    def test_coin_package_creation(self):
        """Test coin package creation."""
        self.assertEqual(self.package.name, 'Starter Pack')
        self.assertEqual(self.package.coins_amount, 500)
        self.assertEqual(self.package.bonus_coins, 100)
        self.assertEqual(self.package.price, 4.99)
    
    def test_total_coins_property(self):
        """Test total coins property."""
        self.assertEqual(self.package.total_coins, 600)
    
    def test_coins_per_dollar_property(self):
        """Test coins per dollar ratio."""
        self.assertAlmostEqual(self.package.coins_per_dollar, 600 / 4.99, places=2)


class UserReferralModelTest(TestCase):
    """Test UserReferral model."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        self.referral = UserReferral.objects.create(
            referrer=self.user,
            referral_code='REF12345'
        )
    
    def test_user_referral_creation(self):
        """Test user referral creation."""
        self.assertEqual(self.referral.referrer, self.user)
        self.assertEqual(self.referral.referral_code, 'REF12345')
        self.assertFalse(self.referral.is_completed)


class PaymentsAPITest(APITestCase):
    """Test payments API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='user@example.com',
            username='user',
            password='testpass123'
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_subscription(self):
        """Test getting user subscription."""
        url = '/api/v1/payments/subscription/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('plan', response.data)
        self.assertIn('status', response.data)
    
    def test_create_subscription(self):
        """Test creating subscription."""
        url = '/api/v1/payments/subscription/create/'
        data = {
            'plan': 'premium_monthly',
            'payment_method': 'card',
            'auto_renew': True
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertIn('subscription', response.data)
    
    def test_create_subscription_invalid_plan(self):
        """Test creating subscription with invalid plan."""
        url = '/api/v1/payments/subscription/create/'
        data = {
            'plan': 'enterprise',
            'payment_method': 'card'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_update_subscription_pause(self):
        """Test pausing subscription."""
        # First create a subscription
        subscription = Subscription.objects.create(
            user=self.user,
            plan='premium_monthly',
            amount=9.99,
            start_date=timezone.now(),
            end_date=timezone.now() + timezone.timedelta(days=30)
        )
        
        url = '/api/v1/payments/subscription/update/'
        data = {
            'action': 'pause',
            'pause_duration': 30
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify subscription is paused
        subscription.refresh_from_db()
        self.assertEqual(subscription.status, 'paused')
    
    def test_update_subscription_cancel(self):
        """Test cancelling subscription."""
        # First create a subscription
        subscription = Subscription.objects.create(
            user=self.user,
            plan='premium_monthly',
            amount=9.99,
            start_date=timezone.now(),
            end_date=timezone.now() + timezone.timedelta(days=30)
        )
        
        url = '/api/v1/payments/subscription/update/'
        data = {
            'action': 'cancel',
            'cancellation_reason': 'Too expensive'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        
        # Verify subscription is cancelled
        subscription.refresh_from_db()
        self.assertEqual(subscription.status, 'canceled')
    
    def test_apply_promo_code(self):
        """Test applying promo code."""
        # Create a promo code
        promo = PromoCode.objects.create(
            code='SAVE20',
            description='20% discount',
            discount_type='percentage',
            discount_value=20,
            valid_from=timezone.now(),
            valid_until=timezone.now() + timezone.timedelta(days=30)
        )
        
        url = '/api/v1/payments/promo-codes/apply/'
        data = {
            'code': 'SAVE20',
            'plan': 'premium_monthly',
            'billing_cycle': 'monthly'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('discount_amount', response.data)
        self.assertIn('final_amount', response.data)
    
    def test_apply_invalid_promo_code(self):
        """Test applying invalid promo code."""
        url = '/api/v1/payments/promo-codes/apply/'
        data = {
            'code': 'INVALID',
            'plan': 'premium_monthly',
            'billing_cycle': 'monthly'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('error', response.data)
    
    def test_get_coin_packages(self):
        """Test getting coin packages."""
        # Create a coin package
        CoinPackage.objects.create(
            name='Starter Pack',
            coins_amount=500,
            bonus_coins=100,
            price=4.99
        )
        
        url = '/api/v1/payments/coins/packages/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], 'Starter Pack')
    
    def test_purchase_coins(self):
        """Test purchasing coins."""
        # Create a coin package
        package = CoinPackage.objects.create(
            name='Starter Pack',
            coins_amount=500,
            bonus_coins=100,
            price=4.99
        )
        
        url = '/api/v1/payments/coins/purchase/'
        data = {
            'package_id': package.id,
            'payment_method': {
                'method_type': 'card',
                'card_number': '4242424242424242',
                'card_expiry': '12/25',
                'card_cvv': '123',
                'cardholder_name': 'Test User'
            }
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertIn('purchase', response.data)
        self.assertIn('total_coins', response.data)
    
    def test_purchase_invalid_coin_package(self):
        """Test purchasing invalid coin package."""
        url = '/api/v1/payments/coins/purchase/'
        data = {
            'package_id': 999,
            'payment_method': {
                'method_type': 'card',
                'card_number': '4242424242424242',
                'card_expiry': '12/25',
                'card_cvv': '123',
                'cardholder_name': 'Test User'
            }
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertIn('error', response.data)
    
    def test_get_payment_history(self):
        """Test getting payment history."""
        # Create some payments
        Payment.objects.create(
            user=self.user,
            amount=9.99,
            payment_method='card',
            transaction_id='txn_123456',
            invoice_number='inv_123456',
            status='completed'
        )
        
        url = '/api/v1/payments/payments/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['amount'], '9.99')
    
    def test_get_subscription_stats(self):
        """Test getting subscription statistics."""
        url = '/api/v1/payments/subscription/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('current_plan', response.data)
        self.assertIn('total_payments', response.data)
        self.assertIn('total_spent', response.data)
    
    def test_get_user_referral(self):
        """Test getting user referral."""
        url = '/api/v1/payments/referral/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('referral_code', response.data)
        self.assertIn('referral_link', response.data)
    
    def test_get_subscription_usage(self):
        """Test getting subscription usage."""
        # Create a subscription first
        subscription = Subscription.objects.create(
            user=self.user,
            plan='premium_monthly',
            amount=9.99,
            start_date=timezone.now(),
            end_date=timezone.now() + timezone.timedelta(days=30)
        )
        
        url = '/api/v1/payments/usage/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('lessons_completed', response.data)
        self.assertIn('tests_taken', response.data)
        self.assertIn('ai_minutes_used', response.data)


class AdminPaymentsAPITest(APITestCase):
    """Test admin payments API endpoints."""
    
    def setUp(self):
        self.user = User.objects.create_user(
            email='admin@example.com',
            username='admin',
            password='testpass123',
            is_staff=True
        )
        refresh = RefreshToken.for_user(self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
    
    def test_get_admin_subscription_stats(self):
        """Test getting admin subscription statistics."""
        url = '/api/v1/payments/payments/stats/'
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_subscriptions', response.data)
        self.assertIn('active_subscriptions', response.data)
        self.assertIn('total_revenue', response.data)
