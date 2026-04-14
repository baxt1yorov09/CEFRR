"""
Signals for accounts app.
"""
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.utils import timezone
from .models import User, UserProfile, UserActivity


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    """Create UserProfile when User is created."""
    if created:
        UserProfile.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    """Save UserProfile when User is saved."""
    if hasattr(instance, 'profile'):
        instance.profile.save()


@receiver(post_save, sender=UserActivity)
def award_coins_and_xp(sender, instance, created, **kwargs):
    """Award coins and XP for user activities."""
    if created and instance.coins_earned > 0:
        instance.user.add_coins(instance.coins_earned, f"{instance.activity_type}: {instance.content_title}")
    
    if created and instance.xp_earned > 0:
        instance.user.add_xp(instance.xp_earned, f"{instance.activity_type}: {instance.content_title}")


@receiver(post_delete, sender=UserActivity)
def revert_coins_and_xp(sender, instance, **kwargs):
    """Revert coins and XP when activity is deleted."""
    if instance.coins_earned > 0:
        from .models import CoinTransaction
        instance.user.coins -= instance.coins_earned
        instance.user.save(update_fields=['coins'])
        
        # Create refund transaction
        CoinTransaction.objects.create(
            user=instance.user,
            transaction_type='refund',
            amount=-instance.coins_earned,
            description=f"Refunded: {instance.activity_type}",
            balance_after=instance.user.coins
        )
    
    if instance.xp_earned > 0:
        from .models import XPTransaction
        instance.user.xp_points -= instance.xp_earned
        instance.user.save(update_fields=['xp_points'])
        
        # Create refund transaction
        XPTransaction.objects.create(
            user=instance.user,
            amount=-instance.xp_earned,
            description=f"Refunded: {instance.activity_type}",
            balance_after=instance.user.xp_points
        )
