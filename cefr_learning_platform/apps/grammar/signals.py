"""
Signals for Grammar app.
"""
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from .models import UserGrammarProgress, GrammarUserStats, GrammarTestAttempt

User = get_user_model()


@receiver(post_save, sender=User)
def create_grammar_stats(sender, instance, created, **kwargs):
    """Create GrammarUserStats when a new user is created."""
    if created:
        GrammarUserStats.objects.create(user=instance)


@receiver(post_save, sender=UserGrammarProgress)
def update_grammar_stats_on_progress(sender, instance, **kwargs):
    """Update grammar stats when progress is updated."""
    try:
        stats = instance.user.grammar_stats
        stats.update_progress()
    except GrammarUserStats.DoesNotExist:
        GrammarUserStats.objects.create(user=instance.user).update_progress()


@receiver(post_save, sender=GrammarTestAttempt)
def update_stats_on_test(sender, instance, **kwargs):
    """Update stats when test is completed."""
    if instance.completed_at:
        try:
            stats = instance.user.grammar_stats
            stats.total_xp_earned += instance.xp_earned
            stats.total_coins_earned += instance.coins_earned
            
            if instance.badge_earned and instance.badge_earned not in stats.badges_earned:
                stats.badges_earned.append(instance.badge_earned)
            
            stats.save()
        except GrammarUserStats.DoesNotExist:
            GrammarUserStats.objects.create(user=instance.user)
