"""
Django app configuration for teachers app.
"""
from django.apps import AppConfig


class TeachersConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.teachers'
    verbose_name = 'Teachers Platform'
