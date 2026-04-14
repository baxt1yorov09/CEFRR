"""
URL configuration for payments app.
"""
from django.urls import path
from . import views

app_name = 'payments'

urlpatterns = [
    # Subscription
    path('subscription/', views.SubscriptionView.as_view(), name='subscription'),
    path('subscription/create/', views.create_subscription, name='create_subscription'),
    path('subscription/update/', views.update_subscription, name='update_subscription'),
    path('subscription/stats/', views.subscription_stats, name='subscription_stats'),
    
    # Payments
    path('payments/', views.PaymentListView.as_view(), name='payment_list'),
    path('payments/stats/', views.admin_subscription_stats, name='payment_stats'),
    
    # Promo Codes
    path('promo-codes/', views.PromoCodeListView.as_view(), name='promo_code_list'),
    path('promo-codes/apply/', views.apply_promo_code, name='apply_promo_code'),
    
    # Coins
    path('coins/packages/', views.CoinPackageListView.as_view(), name='coin_packages'),
    path('coins/purchase/', views.purchase_coins, name='purchase_coins'),
    path('coins/purchases/', views.CoinPurchaseListView.as_view(), name='coin_purchases'),
    
    # Referrals
    path('referral/', views.UserReferralView.as_view(), name='user_referral'),
    
    # Usage
    path('usage/', views.SubscriptionUsageView.as_view(), name='subscription_usage'),
]
