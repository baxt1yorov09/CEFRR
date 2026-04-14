"""
URL configuration for chatbot app.
"""
from django.urls import path
from . import views

app_name = 'chatbot'

urlpatterns = [
    # Core Conversation Management
    path('conversations/start/', views.start_conversation, name='start_conversation'),
    path('conversations/<int:pk>/message/', views.send_message, name='send_message'),
    path('conversations/<int:pk>/', views.get_conversation, name='get_conversation'),
    path('conversations/<int:pk>/end/', views.end_conversation, name='end_conversation'),
    
    # History and Personalities
    path('history/', views.conversation_history, name='conversation_history'),
    path('personalities/', views.get_personalities, name='get_personalities'),
    
    # Topics and Situations
    path('topics/', views.get_topics, name='get_topics'),
    path('situations/', views.get_situations, name='get_situations'),
    
    # Voice Features
    path('voice/process/', views.process_voice_input, name='process_voice_input'),
    path('pronunciation/feedback/', views.get_pronunciation_feedback, name='get_pronunciation_feedback'),
    
    # Analytics and Stats
    path('conversations/<int:pk>/stats/', views.get_conversation_stats, name='get_conversation_stats'),
    path('stats/', views.get_user_stats, name='get_user_stats'),
    path('achievements/', views.get_achievements, name='get_achievements'),
    path('leaderboards/', views.get_leaderboards, name='get_leaderboards'),
    
    # Conversation Management
    path('conversations/<int:pk>/rate/', views.rate_conversation, name='rate_conversation'),
    path('conversations/<int:pk>/report/', views.report_issue, name='report_issue'),
    path('conversations/<int:pk>/delete/', views.delete_conversation, name='delete_conversation'),
    path('conversations/<int:pk>/archive/', views.archive_conversation, name='archive_conversation'),
    path('conversations/archived/', views.get_archived_conversations, name='get_archived_conversations'),
    path('conversations/<int:pk>/restore/', views.restore_conversation, name='restore_conversation'),
    path('conversations/<int:pk>/export/', views.export_conversation, name='export_conversation'),
    
    # Features
    path('conversations/<int:pk>/suggestions/', views.get_suggestions, name='get_suggestions'),
    path('recommendations/', views.get_recommendations, name='get_recommendations'),
    path('preferences/', views.get_preferences, name='get_preferences'),
    path('conversations/<int:pk>/summary/', views.get_summary, name='get_summary'),
    path('conversations/<int:pk>/vocabulary/', views.get_vocabulary, name='get_vocabulary'),
    path('conversations/<int:pk>/vocabulary/save/', views.save_vocabulary, name='save_vocabulary'),
    path('conversations/<int:pk>/corrections/', views.get_corrections, name='get_corrections'),
    path('conversations/<int:pk>/fluency/', views.get_fluency_score, name='get_fluency_score'),
    path('conversations/<int:pk>/insights/', views.get_insights, name='get_insights'),
    
    # Legacy URLs (keep for backward compatibility)
    path('conversations/', views.ConversationListView.as_view(), name='conversation_list'),
    path('conversations/<int:pk>/', views.ConversationDetailView.as_view(), name='conversation_detail'),
    path('conversations/<int:pk>/messages/', views.ChatMessageListView.as_view(), name='message_list'),
    path('conversations/<int:pk>/voice/', views.upload_voice_message, name='upload_voice_message'),
    
    # Reviews
    path('corrections/<int:correction_id>/review/', views.review_grammar_correction, name='review_correction'),
    path('vocabulary/<int:vocabulary_id>/review/', views.review_vocabulary, name='review_vocabulary'),
    
    # Suggestions
    path('suggestions/topics/', views.topic_suggestions, name='topic_suggestions'),
    path('suggestions/situations/', views.situation_suggestions, name='situation_suggestions'),
]
