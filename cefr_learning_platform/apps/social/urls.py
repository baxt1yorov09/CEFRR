"""
URL configuration for social app.
"""
from django.urls import path
from . import views

app_name = 'social'

urlpatterns = [
    # Friends
    path('friends/', views.FriendshipListView.as_view(), name='friend_list'),
    path('friends/request/', views.FriendshipRequestView.as_view(), name='friend_request'),
    path('friends/requests/', views.FriendshipRequestListView.as_view(), name='friend_requests'),
    path('friends/requests/<int:friendship_id>/accept/', views.AcceptFriendRequestView.as_view(), name='accept_friend_request'),
    path('friends/requests/<int:friendship_id>/decline/', views.DeclineFriendRequestView.as_view(), name='decline_friend_request'),
    path('friends/suggestions/', views.friend_suggestions, name='friend_suggestions'),
    
    # Conversations & Chat
    path('conversations/', views.ConversationListView.as_view(), name='conversation_list'),
    path('conversations/<int:pk>/', views.ConversationDetailView.as_view(), name='conversation_detail'),
    path('conversations/<int:conversation_id>/messages/', views.ChatMessageListView.as_view(), name='message_list'),
    path('conversations/<int:conversation_id>/send/', views.SendMessageView.as_view(), name='send_message'),
    path('conversations/<int:conversation_id>/read/', views.MarkMessagesReadView.as_view(), name='mark_messages_read'),
    
    # Study Groups
    path('groups/', views.StudyGroupListView.as_view(), name='group_list'),
    path('groups/create/', views.StudyGroupCreateView.as_view(), name='group_create'),
    path('groups/<int:pk>/', views.StudyGroupDetailView.as_view(), name='group_detail'),
    path('groups/<int:group_id>/join/', views.JoinStudyGroupView.as_view(), name='join_group'),
    
    # Forums
    path('forum/categories/', views.ForumCategoryListView.as_view(), name='forum_categories'),
    path('forum/posts/', views.ForumPostListView.as_view(), name='forum_posts'),
    path('forum/posts/create/', views.ForumPostCreateView.as_view(), name='forum_post_create'),
    path('forum/posts/<slug:slug>/', views.ForumPostDetailView.as_view(), name='forum_post_detail'),
    path('forum/replies/create/', views.ForumReplyCreateView.as_view(), name='forum_reply_create'),
    
    # Challenges
    path('challenges/', views.ChallengeListView.as_view(), name='challenge_list'),
    path('challenges/create/', views.ChallengeCreateView.as_view(), name='challenge_create'),
    path('challenges/<int:challenge_id>/accept/', views.AcceptChallengeView.as_view(), name='accept_challenge'),
    path('challenges/<int:challenge_id>/decline/', views.DeclineChallengeView.as_view(), name='decline_challenge'),
    
    # Leaderboards
    path('leaderboards/', views.LeaderboardListView.as_view(), name='leaderboard'),
    
    # Statistics
    path('stats/', views.social_stats, name='social_stats'),
]
