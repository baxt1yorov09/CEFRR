"""
URL configuration for Learning module.
"""
from django.urls import path
from . import views

app_name = 'learning'

urlpatterns = [
    # Lessons
    path('', views.LessonListView.as_view(), name='lesson-list'),
    path('<int:pk>/', views.LessonDetailView.as_view(), name='lesson-detail'),
    path('<int:pk>/start/', views.StartLessonView.as_view(), name='lesson-start'),
    path('<int:pk>/complete/', views.CompleteLessonView.as_view(), name='lesson-complete'),
    path('<int:pk>/progress/', views.update_lesson_progress, name='lesson-progress'),
    
    # User Progress
    path('my-progress/', views.MyLessonsView.as_view(), name='my-progress'),
    path('recommended/', views.RecommendedLessonsView.as_view(), name='recommended'),
    path('categories/', views.LessonCategoriesView.as_view(), name='categories'),
    path('stats/', views.learning_stats, name='stats'),
]
