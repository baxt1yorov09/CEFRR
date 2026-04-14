"""
Django management command to import CEFR audio content from BBC, VOA, and British Council.
"""
import os
import json
import requests
from django.core.management.base import BaseCommand
from django.core.files.base import ContentFile
from django.conf import settings
from apps.listening.models import Podcast, ListeningComprehension, ComprehensionQuestion, DictationExercise
from urllib.parse import urljoin
import time
from bs4 import BeautifulSoup

class Command(BaseCommand):
    help = 'Import CEFR audio content from BBC Learning English, VOA Learning English, and British Council'

    def add_arguments(self, parser):
        parser.add_argument(
            '--source',
            type=str,
            choices=['bbc', 'voa', 'british', 'all'],
            default='all',
            help='Which source to import from'
        )
        parser.add_argument(
            '--level',
            type=str,
            choices=['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'all'],
            default='all',
            help='CEFR level to import'
        )
        parser.add_argument(
            '--limit',
            type=int,
            default=10,
            help='Number of items to import'
        )
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help='Show what would be imported without actually importing'
        )

    def handle(self, *args, **options):
        source = options['source']
        level = options['level']
        limit = options['limit']
        dry_run = options['dry_run']

        self.stdout.write(self.style.SUCCESS(f'Starting CEFR audio import from {source}...'))

        if dry_run:
            self.stdout.write(self.style.WARNING('DRY RUN MODE - No data will be saved'))

        sources = []
        if source == 'all':
            sources = ['bbc', 'voa', 'british']
        else:
            sources = [source]

        total_imported = 0

        for src in sources:
            self.stdout.write(f'\n=== Importing from {src.upper()} ===')
            
            if src == 'bbc':
                count = self.import_bbc_content(level, limit, dry_run)
            elif src == 'voa':
                count = self.import_voa_content(level, limit, dry_run)
            elif src == 'british':
                count = self.import_british_council_content(level, limit, dry_run)
            
            total_imported += count
            self.stdout.write(f'Imported {count} items from {src}')

        self.stdout.write(self.style.SUCCESS(f'\nTotal imported: {total_imported} items'))

    def import_bbc_content(self, level, limit, dry_run):
        """Import content from BBC Learning English."""
        self.stdout.write('Importing BBC Learning English content...')
        
        # BBC Learning English RSS feeds by CEFR level
        bbc_feeds = {
            'A1': 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
            'A2': 'https://www.bbc.co.uk/learningenglish/english/features/english-at-university',
            'B1': 'https://www.bbc.co.uk/learningenglish/english/features/news-review',
            'B2': 'https://www.bbc.co.uk/learningenglish/english/features/lingohack',
            'C1': 'https://www.bbc.co.uk/learningenglish/english/features/talk-about-enough',
            'C2': 'https://www.bbc.co.uk/learningenglish/english/features/authentic-real-english'
        }

        imported = 0
        
        for cefr_level, url in bbc_feeds.items():
            if level != 'all' and cefr_level != level:
                continue
                
            try:
                content = self.scrape_bbc_page(url, cefr_level)
                if content:
                    for item in content[:limit // len(bbc_feeds)]:
                        if not dry_run:
                            self.create_bbc_podcast(item, cefr_level)
                        imported += 1
                        self.stdout.write(f'  ✓ {item["title"]}')
                time.sleep(1)  # Be respectful to the server
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'Error importing from {url}: {str(e)}'))

        return imported

    def import_voa_content(self, level, limit, dry_run):
        """Import content from VOA Learning English."""
        self.stdout.write('Importing VOA Learning English content...')
        
        # VOA Learning English RSS feeds
        voa_feeds = {
            'A1': 'https://learningenglish.voanews.com/p/5637.html',
            'A2': 'https://learningenglish.voanews.com/p/5638.html',
            'B1': 'https://learningenglish.voanews.com/p/5639.html',
            'B2': 'https://learningenglish.voanews.com/p/5620.html',
            'C1': 'https://learningenglish.voanews.com/p/5636.html',
            'C2': 'https://learningenglish.voanews.com/p/5635.html'
        }

        imported = 0
        
        for cefr_level, url in voa_feeds.items():
            if level != 'all' and cefr_level != level:
                continue
                
            try:
                content = self.scrape_voa_page(url, cefr_level)
                if content:
                    for item in content[:limit // len(voa_feeds)]:
                        if not dry_run:
                            self.create_voa_podcast(item, cefr_level)
                        imported += 1
                        self.stdout.write(f'  ✓ {item["title"]}')
                time.sleep(1)
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'Error importing from {url}: {str(e)}'))

        return imported

    def import_british_council_content(self, level, limit, dry_run):
        """Import content from British Council LearnEnglish."""
        self.stdout.write('Importing British Council content...')
        
        # British Council content by level
        bc_feeds = {
            'A1': 'https://learnenglish.britishcouncil.org/skills/listening/a1-listening',
            'A2': 'https://learnenglish.britishcouncil.org/skills/listening/a2-listening',
            'B1': 'https://learnenglish.britishcouncil.org/skills/listening/b1-listening',
            'B2': 'https://learnenglish.britishcouncil.org/skills/listening/b2-listening',
            'C1': 'https://learnenglish.britishcouncil.org/skills/listening/c1-listening'
        }

        imported = 0
        
        for cefr_level, url in bc_feeds.items():
            if level != 'all' and cefr_level != level:
                continue
                
            try:
                content = self.scrape_british_council_page(url, cefr_level)
                if content:
                    for item in content[:limit // len(bc_feeds)]:
                        if not dry_run:
                            self.create_bc_podcast(item, cefr_level)
                        imported += 1
                        self.stdout.write(f'  ✓ {item["title"]}')
                time.sleep(1)
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'Error importing from {url}: {str(e)}'))

        return imported

    def scrape_bbc_page(self, url, level):
        """Scrape BBC Learning English page for audio content."""
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            response = requests.get(url, headers=headers, timeout=10)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            content = []
            
            # Find audio links and titles
            audio_links = soup.find_all('a', {'data-media-id': True})
            
            for link in audio_links[:5]:  # Limit to 5 items
                title_elem = link.find('span', class_='title')
                if title_elem:
                    title = title_elem.get_text().strip()
                    audio_url = f"https://www.bbc.co.uk{link.get('href', '')}"
                    
                    # Get description
                    desc_elem = link.find_next('p', class_='description')
                    description = desc_elem.get_text().strip() if desc_elem else f"BBC Learning English {level} content"
                    
                    content.append({
                        'title': title,
                        'description': description,
                        'audio_url': audio_url,
                        'duration': 300,  # Default 5 minutes
                        'level': level,
                        'source': 'BBC'
                    })
            
            return content
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Error scraping BBC: {str(e)}'))
            return []

    def scrape_voa_page(self, url, level):
        """Scrape VOA Learning English page for audio content."""
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            response = requests.get(url, headers=headers, timeout=10)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            content = []
            
            # Find article links
            articles = soup.find_all('div', class_='media')
            
            for article in articles[:5]:
                title_elem = article.find('h3')
                if title_elem:
                    title = title_elem.get_text().strip()
                    
                    link_elem = article.find('a')
                    article_url = urljoin('https://learningenglish.voanews.com', link_elem.get('href')) if link_elem else url
                    
                    # Get description
                    desc_elem = article.find('p')
                    description = desc_elem.get_text().strip() if desc_elem else f"VOA Learning English {level} content"
                    
                    content.append({
                        'title': title,
                        'description': description,
                        'audio_url': article_url,
                        'duration': 300,
                        'level': level,
                        'source': 'VOA'
                    })
            
            return content
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Error scraping VOA: {str(e)}'))
            return []

    def scrape_british_council_page(self, url, level):
        """Scrape British Council LearnEnglish page for audio content."""
        try:
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            response = requests.get(url, headers=headers, timeout=10)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            content = []
            
            # Find task links
            tasks = soup.find_all('div', class_='task')
            
            for task in tasks[:5]:
                title_elem = task.find('h3')
                if title_elem:
                    title = title_elem.get_text().strip()
                    
                    link_elem = task.find('a')
                    task_url = urljoin('https://learnenglish.britishcouncil.org', link_elem.get('href')) if link_elem else url
                    
                    # Get description
                    desc_elem = task.find('div', class_='description')
                    description = desc_elem.get_text().strip() if desc_elem else f"British Council {level} listening content"
                    
                    content.append({
                        'title': title,
                        'description': description,
                        'audio_url': task_url,
                        'duration': 300,
                        'level': level,
                        'source': 'British Council'
                    })
            
            return content
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Error scraping British Council: {str(e)}'))
            return []

    def create_bbc_podcast(self, item, level):
        """Create BBC podcast in database."""
        podcast = Podcast.objects.create(
            title=item['title'],
            description=item['description'],
            host='BBC Learning English',
            level=level,
            topic='education',
            duration_seconds=item['duration'],
            accent='british',
            has_transcript=True,
            is_featured=True,
            transcript=f"[BBC Transcript] {item['description']}"
        )
        return podcast

    def create_voa_podcast(self, item, level):
        """Create VOA podcast in database."""
        podcast = Podcast.objects.create(
            title=item['title'],
            description=item['description'],
            host='VOA Learning English',
            level=level,
            topic='news',
            duration_seconds=item['duration'],
            accent='american',
            has_transcript=True,
            is_featured=True,
            transcript=f"[VOA Transcript] {item['description']}"
        )
        return podcast

    def create_bc_podcast(self, item, level):
        """Create British Council podcast in database."""
        podcast = Podcast.objects.create(
            title=item['title'],
            description=item['description'],
            host='British Council',
            level=level,
            topic='education',
            duration_seconds=item['duration'],
            accent='british',
            has_transcript=True,
            is_featured=True,
            transcript=f"[British Council Transcript] {item['description']}"
        )
        return podcast
