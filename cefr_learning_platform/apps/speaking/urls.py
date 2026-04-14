"""
URL configuration for speaking app.
"""
from django.urls import path
from . import views

app_name = 'speaking'

urlpatterns = [
    # Speaking Topics
    path('topics/', views.SpeakingTopicListView.as_view(), name='topic_list'),
    
    # Speaking Sessions
    path('sessions/', views.SpeakingSessionListView.as_view(), name='session_list'),
    path('sessions/<uuid:session_id>/', views.SpeakingSessionDetailView.as_view(), name='session_detail'),
    path('sessions/<uuid:session_id>/complete/', views.complete_session, name='complete_session'),
    
    # AI Conversation
    path('ai-conversation/', views.AIConversationView.as_view(), name='ai_conversation'),
    
    # Statistics
    path('stats/', views.speaking_stats, name='speaking_stats'),
    
    # Goals
    path('goals/', views.SpeakingGoalsListView.as_view(), name='goals_list'),
    path('goals/<int:pk>/', views.SpeakingGoalsDetailView.as_view(), name='goals_detail'),
    
    # Challenges
    path('challenges/', views.SpeakingChallengeListView.as_view(), name='challenge_list'),
]
