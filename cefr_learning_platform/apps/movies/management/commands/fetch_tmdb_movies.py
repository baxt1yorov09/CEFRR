"""
Management command to fetch popular movies from TMDB API.
"""
from django.core.management.base import BaseCommand
from django.utils import timezone
from apps.movies.services import tmdb_service, map_tmdb_movie_to_django, map_tmdb_tv_to_django
from apps.movies.models import Movie


class Command(BaseCommand):
    help = 'Fetch popular movies and TV shows from TMDB API and import them into the database'
    
    def add_arguments(self, parser):
        parser.add_argument(
            '--type',
            type=str,
            choices=['movies', 'tv', 'both'],
            default='movies',
            help='Type of content to fetch (movies, tv, or both)'
        )
        parser.add_argument(
            '--pages',
            type=int,
            default=3,
            help='Number of pages to fetch (default: 3)'
        )
        parser.add_argument(
            '--limit',
            type=int,
            default=20,
            help='Maximum number of items to import (default: 20)'
        )
        parser.add_argument(
            '--force',
            action='store_true',
            help='Force update existing movies'
        )
    
    def handle(self, *args, **options):
        type_to_fetch = options['type']
        pages_to_fetch = options['pages']
        limit = options['limit']
        force_update = options['force']
        
        self.stdout.write(self.style.SUCCESS(f'Starting to fetch {type_to_fetch} from TMDB...'))
        
        total_imported = 0
        
        if type_to_fetch in ['movies', 'both']:
            total_imported += self.fetch_movies(pages_to_fetch, limit, force_update)
        
        if type_to_fetch in ['tv', 'both']:
            total_imported += self.fetch_tv_shows(pages_to_fetch, limit, force_update)
        
        self.stdout.write(
            self.style.SUCCESS(f'Successfully imported {total_imported} items from TMDB!')
        )
    
    def fetch_movies(self, pages, limit, force_update):
        """Fetch popular movies from TMDB."""
        self.stdout.write('Fetching popular movies...')
        imported_count = 0
        
        for page in range(1, pages + 1):
            if imported_count >= limit:
                break
                
            self.stdout.write(f'Fetching page {page}...')
            data = tmdb_service.get_popular_movies(page)
            
            if not data or 'results' not in data:
                self.stdout.write(self.style.ERROR(f'Failed to fetch page {page}'))
                continue
            
            for movie_data in data['results']:
                if imported_count >= limit:
                    break
                
                # Get detailed movie information
                detailed_data = tmdb_service.get_movie_details(movie_data['id'])
                if not detailed_data:
                    continue
                
                # Map to Django format
                movie_fields = map_tmdb_movie_to_django(detailed_data)
                
                # Check if movie already exists
                existing_movie = None
                if movie_fields.get('tmdb_id'):
                    existing_movie = Movie.objects.filter(tmdb_id=movie_fields['tmdb_id']).first()
                
                if existing_movie:
                    if force_update:
                        # Update existing movie
                        for key, value in movie_fields.items():
                            if hasattr(existing_movie, key):
                                setattr(existing_movie, key, value)
                        existing_movie.save()
                        self.stdout.write(f'Updated: {existing_movie.title}')
                        imported_count += 1
                    else:
                        self.stdout.write(f'Skipped (already exists): {existing_movie.title}')
                else:
                    # Create new movie
                    try:
                        movie = Movie.objects.create(**movie_fields)
                        self.stdout.write(self.style.SUCCESS(f'Imported: {movie.title}'))
                        imported_count += 1
                    except Exception as e:
                        self.stdout.write(self.style.ERROR(f'Failed to import {movie_fields.get("title", "Unknown")}: {str(e)}'))
        
        return imported_count
    
    def fetch_tv_shows(self, pages, limit, force_update):
        """Fetch popular TV shows from TMDB."""
        self.stdout.write('Fetching popular TV shows...')
        imported_count = 0
        
        for page in range(1, pages + 1):
            if imported_count >= limit:
                break
                
            self.stdout.write(f'Fetching page {page}...')
            data = tmdb_service.get_popular_tv_shows(page)
            
            if not data or 'results' not in data:
                self.stdout.write(self.style.ERROR(f'Failed to fetch page {page}'))
                continue
            
            for tv_data in data['results']:
                if imported_count >= limit:
                    break
                
                # Get detailed TV show information
                detailed_data = tmdb_service.get_tv_show_details(tv_data['id'])
                if not detailed_data:
                    continue
                
                # Map to Django format
                movie_fields = map_tmdb_tv_to_django(detailed_data)
                
                # Check if TV show already exists
                existing_movie = None
                if movie_fields.get('tmdb_id'):
                    existing_movie = Movie.objects.filter(tmdb_id=movie_fields['tmdb_id']).first()
                
                if existing_movie:
                    if force_update:
                        # Update existing movie
                        for key, value in movie_fields.items():
                            if hasattr(existing_movie, key):
                                setattr(existing_movie, key, value)
                        existing_movie.save()
                        self.stdout.write(f'Updated: {existing_movie.title}')
                        imported_count += 1
                    else:
                        self.stdout.write(f'Skipped (already exists): {existing_movie.title}')
                else:
                    # Create new movie (TV show)
                    try:
                        movie = Movie.objects.create(**movie_fields)
                        self.stdout.write(self.style.SUCCESS(f'Imported TV show: {movie.title}'))
                        imported_count += 1
                    except Exception as e:
                        self.stdout.write(self.style.ERROR(f'Failed to import TV show {movie_fields.get("title", "Unknown")}: {str(e)}'))
        
        return imported_count
