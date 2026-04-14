"""
Django app configuration for profile app.
"""
from django.apps import AppConfig


class ProfileConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.profile'
    verbose_name = 'Profile & Settings'
