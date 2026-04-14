"""
URL configuration for CEFR Learning Platform project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

def health_check(request):
    """Health check endpoint for load balancers."""
    return HttpResponse("OK", status=200)

urlpatterns = [
    # Browser reload for development
    path('__reload__/', include('django_browser_reload.urls')),
    
    # Health check
    path('health/', health_check, name='health_check'),
    
    # Admin
    path('admin/', admin.site.urls),
    
    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    
    # API v1
    path('api/v1/auth/', include('apps.accounts.urls')),
    path('api/v1/learning/', include('apps.learning.urls')),
    path('api/v1/vocabulary/', include('apps.vocabulary.urls')),
    path('api/v1/speaking/', include('apps.speaking.urls')),
    path('api/v1/reading/', include('apps.reading.urls')),
    path('api/v1/writing/', include('apps.writing.urls')),
    path('api/v1/listening/', include('apps.listening.urls')),
    path('api/v1/movies/', include('apps.movies.urls')),
    path('api/v1/books/', include('apps.books.urls')),
    path('api/v1/tests/', include('apps.tests.urls')),
    path('api/v1/teachers/', include('apps.teachers.urls')),
    path('api/v1/social/', include('apps.social.urls')),
    path('api/v1/gamification/', include('apps.gamification.urls')),
    path('api/v1/translation/', include('apps.translation.urls')),
    path('api/v1/payments/', include('apps.payments.urls')),
    path('api/v1/analytics/', include('apps.analytics.urls')),
    path('api/v1/grammar/', include('apps.grammar.urls')),
    path('api/v1/chatbot/', include('apps.chatbot.urls')),
    
    # Frontend routes (will be handled by React in production)
    # path('', include('apps.frontend.urls')),
]

# Serve media and static files in developmen
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    
    # Debug toolbar
    if 'debug_toolbar' in settings.INSTALLED_APPS:
        import debug_toolbar
        urlpatterns = [
            path('__debug__/', include(debug_toolbar.urls)),
        ] + urlpatterns
