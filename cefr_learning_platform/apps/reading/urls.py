"""
URL configuration for reading app.
"""
from django.urls import path
from . import views

app_name = 'reading'

urlpatterns = [
    # Articles
    path('articles/', views.ArticleListView.as_view(), name='article_list'),
    path('articles/<int:pk>/', views.ArticleDetailView.as_view(), name='article_detail'),
    path('articles/<int:article_id>/bookmark/', views.bookmark_article, name='bookmark_article'),
    path('articles/<int:article_id>/rate/', views.rate_article, name='rate_article'),
    
    # Reading Progress
    path('progress/', views.UserReadingProgressListView.as_view(), name='progress_list'),
    path('progress/update/', views.UpdateReadingProgressView.as_view(), name='update_progress'),
    
    # Comprehension Questions
    path('articles/<int:article_id>/questions/', views.ComprehensionQuestionListView.as_view(), name='question_list'),
    path('questions/answer/', views.AnswerQuestionView.as_view(), name='answer_question'),
    
    # Statistics
    path('stats/', views.reading_stats, name='reading_stats'),
    
    # Goals
    path('goals/', views.ReadingGoalsListView.as_view(), name='goals_list'),
    
    # Challenges
    path('challenges/', views.ReadingChallengeListView.as_view(), name='challenge_list'),
]
