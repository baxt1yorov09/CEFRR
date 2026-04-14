"""
URL configuration for translation app.
"""
from django.urls import path
from . import views

app_name = 'translation'

urlpatterns = [
    # Core Translation
    path('translate/', views.translate_text, name='translate_text'),
    path('image-ocr/', views.translate_image, name='translate_image'),
    path('document/', views.translate_document, name='translate_document'),
    
    # Translation History
    path('history/', views.translation_history, name='translation_history'),
    
    # Phrasebook
    path('save-phrase/', views.save_phrase, name='save_phrase'),
    path('phrasebook/', views.get_phrasebook, name='get_phrasebook'),
    
    # Collections
    path('collections/', views.get_collections, name='get_collections'),
    path('collections/create/', views.create_collection, name='create_collection'),
    
    # Legacy URLs (keep for backward compatibility)
    path('translations/', views.TranslationView.as_view(), name='translation_list'),
    path('translations/<int:pk>/', views.TranslationView.as_view(), name='translation_detail'),
    path('translations/<int:pk>/save/', views.save_translation, name='save_translation'),
    path('translations/<int:pk>/favorite/', views.favorite_translation, name='favorite_translation'),
    path('translations/<int:pk>/grammar/', views.grammar_notes, name='grammar_notes'),
    path('translations/<int:pk>/context/', views.context_examples, name='context_examples'),
    
    # Language Pairs
    path('language-pairs/', views.language_pairs, name='language_pairs'),
    
    # Phrases
    path('phrasebooks/<int:phrasebook_id>/phrases/', views.PhraseListView.as_view(), name='phrase_list'),
    path('phrases/<int:pk>/', views.PhraseDetailView.as_view(), name='phrase_detail'),
    path('phrases/<int:phrase_id>/practice/', views.practice_phrase, name='practice_phrase'),
    path('phrases/<int:phrase_id>/recordings/', views.voice_recordings, name='voice_recordings'),
    
    # Voice Recordings
    path('voice-recordings/upload/', views.upload_voice_recording, name='upload_voice_recording'),
    path('voice-recordings/<int:recording_id>/', views.delete_voice_recording, name='delete_voice_recording'),
    
    # Vocabulary
    path('vocabulary/', views.user_vocabulary, name='user_vocabulary'),
    path('vocabulary/add/', views.add_vocabulary, name='add_vocabulary'),
    
    # Idioms
    path('idioms/', views.idioms, name='idioms'),
    
    # Conversation Practice
    path('conversations/', views.conversation_practice, name='conversation_practice'),
    path('conversations/start/', views.start_conversation, name='start_conversation'),
    
    # Batch Translation
    path('batch/', views.batch_translation, name='batch_translation'),
    
    # Statistics
    path('stats/', views.translation_stats, name='translation_stats'),
]
