"""
URL configuration for vocabulary app.
"""
from django.urls import path
from . import views

app_name = 'vocabulary'

urlpatterns = [
    # Vocabulary Words
    path('words/', views.VocabularyWordListView.as_view(), name='word_list'),
    
    # User Vocabulary
    path('my-words/', views.UserVocabularyListView.as_view(), name='user_vocabulary_list'),
    path('my-words/<int:pk>/', views.UserVocabularyDetailView.as_view(), name='user_vocabulary_detail'),
    path('my-words/review/', views.VocabularyReviewView.as_view(), name='vocabulary_review'),
    path('my-words/add/', views.add_word_to_vocabulary, name='add_word'),
    path('my-words/queue/', views.get_review_queue, name='review_queue'),
    path('my-words/bulk-review/', views.bulk_review, name='bulk_review'),
    
    # Vocabulary Sets
    path('sets/', views.VocabularySetListView.as_view(), name='set_list'),
    path('sets/<int:pk>/', views.VocabularySetDetailView.as_view(), name='set_detail'),
    
    # Word of the Day
    path('word-of-the-day/', views.WordOfTheDayView.as_view(), name='word_of_the_day'),
    
    # Statistics
    path('stats/', views.vocabulary_stats, name='vocabulary_stats'),
]
