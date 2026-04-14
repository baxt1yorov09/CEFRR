"""
URL configuration for books app.
"""
from django.urls import path
from . import views

app_name = 'books'

urlpatterns = [
    # Books
    path('', views.BookListView.as_view(), name='book_list'),
    path('<int:pk>/', views.BookDetailView.as_view(), name='book_detail'),
    path('search/', views.book_search, name='book_search'),
    path('recommendations/', views.recommendations, name='recommendations'),
    path('<int:book_id>/download/', views.download_book, name='download_book'),
    
    # Reading Progress
    path('<int:book_id>/progress/', views.ReadingProgressView.as_view(), name='reading_progress'),
    
    # Book Notes
    path('<int:book_id>/notes/', views.BookNoteListView.as_view(), name='note_list'),
    path('<int:book_id>/notes/<int:pk>/', views.BookNoteDetailView.as_view(), name='note_detail'),
    
    # Book Ratings
    path('<int:book_id>/rating/', views.BookRatingView.as_view(), name='book_rating'),
    
    # Bookmarks
    path('<int:book_id>/bookmarks/', views.BookmarkListView.as_view(), name='bookmark_list'),
    
    # Vocabulary
    path('<int:book_id>/vocabulary/', views.VocabularyWordListView.as_view(), name='vocabulary_list'),
    path('<int:book_id>/vocabulary/<int:pk>/', views.VocabularyWordDetailView.as_view(), name='vocabulary_detail'),
    path('vocabulary/<int:word_id>/review/', views.review_vocabulary, name='review_vocabulary'),
    
    # Reading Sessions
    path('sessions/', views.ReadingSessionListView.as_view(), name='session_list'),
    path('sessions/<int:session_id>/end/', views.end_reading_session, name='end_session'),
    
    # Reading Challenges
    path('challenges/', views.ReadingChallengeListView.as_view(), name='challenge_list'),
    path('challenges/join/', views.join_challenge, name='join_challenge'),
    path('challenges/progress/', views.UserChallengeProgressListView.as_view(), name='challenge_progress'),
    path('challenges/<int:progress_id>/update/', views.update_challenge_progress, name='update_challenge_progress'),
    
    # Book Clubs
    path('clubs/', views.BookClubListView.as_view(), name='club_list'),
    path('clubs/<int:pk>/', views.BookClubDetailView.as_view(), name='club_detail'),
    # path('clubs/create/', views.create_book_club, name='create_club'),
    path('clubs/join/', views.join_book_club, name='join_club'),
    path('clubs/user/', views.user_book_clubs, name='user_clubs'),
    path('clubs/<int:club_id>/members/', views.book_club_members, name='club_members'),
    path('clubs/<int:club_id>/discussions/', views.book_club_discussions, name='club_discussions'),
    
    # Discussion Threads
    path('clubs/<int:club_id>/discussions/', views.DiscussionThreadListView.as_view(), name='discussion_list'),
    # path('clubs/<int:club_id>/discussions/<int:pk>/', views.DiscussionThreadDetailView.as_view(), name='discussion_detail'),
    
    # Discussion Messages
    path('discussions/<int:thread_id>/messages/', views.DiscussionMessageListView.as_view(), name='message_list'),
    
    # Statistics
    path('stats/', views.reading_stats, name='reading_stats'),
    
    # Recommendation Feedback
    path('recommendations/feedback/', views.recommendation_feedback, name='recommendation_feedback'),
]
