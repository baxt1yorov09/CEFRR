"""
URL configuration for Grammar app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    GrammarTopicViewSet, GrammarExerciseViewSet, GrammarTestViewSet,
    GrammarProgressView, GrammarChatViewSet
)

router = DefaultRouter()
router.register(r'topics', GrammarTopicViewSet, basename='grammar-topics')
router.register(r'exercises', GrammarExerciseViewSet, basename='grammar-exercises')
router.register(r'tests', GrammarTestViewSet, basename='grammar-tests')
router.register(r'chat', GrammarChatViewSet, basename='grammar-chat')

app_name = 'grammar'

urlpatterns = [
    path('', include(router.urls)),
    path('progress/', GrammarProgressView.as_view(), name='progress'),
]
