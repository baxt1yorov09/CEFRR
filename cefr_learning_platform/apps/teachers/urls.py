"""
URL configuration for teachers app.
"""
from django.urls import path
from . import views

app_name = 'teachers'

urlpatterns = [
    # Teachers
    path('', views.TeacherListView.as_view(), name='teacher_list'),
    path('<int:pk>/', views.TeacherDetailView.as_view(), name='teacher_detail'),
    path('<int:teacher_id>/availability/', views.TeacherAvailabilityView.as_view(), name='teacher_availability'),
    path('check-availability/', views.CheckAvailabilityView.as_view(), name='check_availability'),
    
    # Lessons
    path('lessons/', views.LessonListView.as_view(), name='lesson_list'),
    path('lessons/create/', views.LessonCreateView.as_view(), name='lesson_create'),
    path('lessons/<int:pk>/', views.LessonDetailView.as_view(), name='lesson_detail'),
    path('lessons/<int:lesson_id>/cancel/', views.LessonCancelView.as_view(), name='lesson_cancel'),
    path('lessons/<int:lesson_id>/reschedule/', views.LessonRescheduleView.as_view(), name='lesson_reschedule'),
    path('lessons/<int:lesson_id>/start/', views.LessonStartView.as_view(), name='lesson_start'),
    path('lessons/<int:lesson_id>/complete/', views.LessonCompleteView.as_view(), name='lesson_complete'),
    
    # Lesson Packages
    path('packages/', views.LessonPackageListView.as_view(), name='package_list'),
    
    # Reviews
    path('reviews/', views.TeacherReviewCreateView.as_view(), name='review_create'),
    
    # AI Teachers
    path('ai/', views.AITeacherListView.as_view(), name='ai_teacher_list'),
    path('ai/<int:ai_teacher_id>/start/', views.AITeacherSessionStartView.as_view(), name='ai_session_start'),
    
    # Statistics
    path('stats/teacher/', views.TeacherStatsView.as_view(), name='teacher_stats'),
    path('stats/student/', views.StudentTeacherStatsView.as_view(), name='student_teacher_stats'),
]
