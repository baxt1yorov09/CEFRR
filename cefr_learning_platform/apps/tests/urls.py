"""
URL configuration for tests app.
"""
from django.urls import path
from . import views

app_name = 'tests'

urlpatterns = [
    # Assessments
    path('', views.AssessmentListView.as_view(), name='assessment_list'),
    path('<int:pk>/', views.AssessmentDetailView.as_view(), name='assessment_detail'),
    path('start/', views.StartAssessmentView.as_view(), name='start_assessment'),
    path('session/<uuid:session_id>/questions/', views.GetAssessmentQuestionsView.as_view(), name='get_questions'),
    path('session/<uuid:session_id>/answer/', views.SubmitAnswerView.as_view(), name='submit_answer'),
    path('session/<uuid:session_id>/complete/', views.CompleteAssessmentView.as_view(), name='complete_assessment'),
    
    # User Assessments
    path('my-assessments/', views.UserAssessmentListView.as_view(), name='user_assessments'),
    path('recommendations/', views.StudyRecommendationListView.as_view(), name='recommendations'),
    
    # Statistics
    path('stats/', views.assessment_stats, name='assessment_stats'),
]