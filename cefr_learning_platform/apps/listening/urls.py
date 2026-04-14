"""
URL configuration for listening app.
"""
from django.urls import path
from . import views

app_name = 'listening'

urlpatterns = [
    # Podcasts
    path('podcasts/', views.PodcastListView.as_view(), name='podcast_list'),
    path('podcasts/<int:pk>/', views.PodcastDetailView.as_view(), name='podcast_detail'),
    path('podcasts/<int:podcast_id>/rate/', views.rate_podcast, name='rate_podcast'),
    path('podcasts/<int:podcast_id>/download/', views.download_podcast, name='download_podcast'),
    path('podcasts/search/', views.podcast_search, name='podcast_search'),
    
    # Listening Sessions
    path('sessions/', views.ListeningSessionListView.as_view(), name='session_list'),
    path('sessions/<int:pk>/', views.ListeningSessionDetailView.as_view(), name='session_detail'),
    path('sessions/<int:session_id>/end/', views.end_listening_session, name='end_session'),
    
    # Dictation Exercises
    path('dictation/', views.DictationExerciseListView.as_view(), name='dictation_list'),
    path('dictation/<int:pk>/', views.DictationExerciseDetailView.as_view(), name='dictation_detail'),
    path('dictation/attempt/', views.attempt_dictation, name='attempt_dictation'),
    
    # Accent Training
    path('accent/', views.AccentTrainingListView.as_view(), name='accent_list'),
    path('accent/<int:pk>/', views.AccentTrainingDetailView.as_view(), name='accent_detail'),
    path('accent/quiz/', views.attempt_accent_quiz, name='attempt_accent_quiz'),
    
    # Listening Comprehension
    path('comprehension/', views.ListeningComprehensionListView.as_view(), name='comprehension_list'),
    path('comprehension/<int:pk>/', views.ListeningComprehensionDetailView.as_view(), name='comprehension_detail'),
    path('comprehension/<int:test_id>/questions/', views.comprehension_questions, name='comprehension_questions'),
    path('comprehension/<int:test_id>/start/', views.start_comprehension_test, name='start_comprehension'),
    path('comprehension/submit/<int:attempt_id>/', views.submit_comprehension_test, name='submit_comprehension'),
    
    # Vocabulary
    path('vocabulary/', views.VocabularyFromListeningListView.as_view(), name='vocabulary_list'),
    path('vocabulary/<int:vocabulary_id>/review/', views.review_vocabulary, name='review_vocabulary'),
    
    # Statistics and Progress
    path('stats/', views.listening_stats, name='listening_stats'),
    path('progress/', views.listening_progress, name='listening_progress'),
    path('recommendations/', views.listening_recommendations, name='recommendations'),
    path('challenges/', views.listening_challenges, name='listening_challenges'),
    path('analytics/', views.listening_analytics, name='listening_analytics'),
    path('vocabulary-progress/', views.vocabulary_progress, name='vocabulary_progress'),
    path('accent-progress/', views.accent_training_progress, name='accent_progress'),
    path('goals/', views.listening_goals, name='listening_goals'),
    
    # Feedback
    path('feedback/', views.listening_feedback, name='listening_feedback'),
]
