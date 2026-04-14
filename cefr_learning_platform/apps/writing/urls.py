"""
URL configuration for writing app.
"""
from django.urls import path
from . import views

app_name = 'writing'

urlpatterns = [
    # Writing Prompts
    path('prompts/', views.WritingPromptListView.as_view(), name='prompt_list'),
    path('prompts/<int:pk>/', views.WritingPromptDetailView.as_view(), name='prompt_detail'),
    path('prompts/search/', views.prompt_search, name='prompt_search'),
    
    # Writing Attempts
    path('attempts/', views.WritingAttemptListView.as_view(), name='attempt_list'),
    path('attempts/<int:pk>/', views.WritingAttemptDetailView.as_view(), name='attempt_detail'),
    path('attempts/submit/', views.submit_for_review, name='submit_for_review'),
    
    # Grammar Corrections
    path('attempts/<int:attempt_id>/corrections/', views.GrammarCorrectionListView.as_view(), name='correction_list'),
    path('corrections/<int:correction_id>/review/', views.review_grammar_correction, name='review_correction'),
    
    # Writing Templates
    path('templates/', views.WritingTemplateListView.as_view(), name='template_list'),
    path('templates/<int:pk>/', views.WritingTemplateDetailView.as_view(), name='template_detail'),
    path('templates/search/', views.template_search, name='template_search'),
    
    # Writing Reviews
    path('attempts/<int:attempt_id>/reviews/', views.WritingReviewListView.as_view(), name='review_list'),
    
    # Progress and Statistics
    path('progress/', views.writing_progress, name='writing_progress'),
    path('stats/', views.writing_stats, name='writing_stats'),
    path('analytics/', views.writing_analytics, name='writing_analytics'),
    path('goals/', views.writing_goals, name='writing_goals'),
    path('streaks/', views.writing_streaks, name='writing_streaks'),
    
    # Challenges
    path('challenges/', views.writing_challenges, name='challenge_list'),
    path('challenges/join/', views.join_challenge, name='join_challenge'),
    path('challenges/progress/', views.UserChallengeProgressListView.as_view(), name='challenge_progress'),
    path('challenges/<int:progress_id>/update/', views.update_challenge_progress, name='update_challenge_progress'),
    
    # Vocabulary
    path('vocabulary/', views.WritingVocabularyListView.as_view(), name='vocabulary_list'),
    path('vocabulary/<int:vocabulary_id>/review/', views.review_vocabulary, name='review_vocabulary'),
    
    # Recommendations
    path('recommendations/', views.writing_recommendations, name='writing_recommendations'),
]
