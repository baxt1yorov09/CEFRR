# CEFR Learning Platform

A comprehensive English learning platform following CEFR standards (A1-C2) with AI-powered features, gamification, and social learning.

## 🚀 Features

### Core Learning Modules
- **Speaking Practice**: AI-powered conversation partner with real-time feedback
- **Vocabulary Builder**: Flashcards with spaced repetition algorithm
- **Reading Practice**: Interactive articles with comprehension tests
- **Writing Practice**: AI-assisted essay writing and grammar correction
- **Listening Practice**: Podcasts and dictation exercises
- **Grammar Section**: Interactive lessons and practice exercises

### Advanced Features
- **Movies & Series**: Interactive subtitles with vocabulary extraction
- **Books & Audiobooks**: Graded readers with progress tracking
- **Test Center**: CEFR level assessments and mock IELTS/TOEFL
- **Teachers Platform**: Live lessons with qualified instructors
- **Social Features**: Friends, chat, forums, and study groups
- **Gamification**: Coins, XP, badges, and learning streaks

### Technical Features
- **AI Integration**: OpenAI for chat and writing assistance
- **Speech Recognition**: Google Cloud Speech-to-Text
- **Real-time Communication**: WebSocket-based chat
- **Payment System**: Stripe integration for subscriptions
- **Mobile Responsive**: Modern UI with Tailwind CSS

## 🛠 Tech Stack

### Backend
- **Framework**: Django 5.0
- **API**: Django REST Framework
- **Authentication**: JWT tokens
- **Database**: PostgreSQL (production) / SQLite (development)
- **Cache**: Redis
- **Background Tasks**: Celery
- **Real-time**: Django Channels

### Frontend
- **Styling**: Tailwind CSS
- **JavaScript**: Vanilla JS with modern features
- **Icons**: Heroicons
- **Charts**: Chart.js

### Third-party Services
- **AI**: OpenAI API
- **Speech**: Google Cloud Speech & Text-to-Speech
- **Payments**: Stripe
- **Email**: SendGrid
- **File Storage**: AWS S3 (production)

## 📋 Prerequisites

- Python 3.9+
- PostgreSQL (for production)
- Redis (for caching and background tasks)
- Node.js (for frontend assets, optional)

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/your-username/cefr-learning-platform.git
cd cefr-learning-platform
```

### 2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 5. Run database migrations
```bash
python manage.py migrate
```

### 6. Create superuser
```bash
python manage.py createsuperuser
```

### 7. Start the development server
```bash
python manage.py runserver
```

### 8. Start Celery worker (optional)
```bash
celery -A cefr_learning_platform worker -l info
```

### 9. Start Redis (if not running)
```bash
redis-server
```

## 📁 Project Structure

```
cefr_learning_platform/
├── apps/
│   ├── accounts/          # User authentication and profiles
│   ├── learning/          # Lessons and progress tracking
│   ├── vocabulary/        # Flashcards and word management
│   ├── speaking/          # Voice practice and AI chat
│   ├── reading/           # Articles and books
│   ├── writing/           # Essay writing and grammar
│   ├── listening/         # Audio content and podcasts
│   ├── movies/            # Movie library with subtitles
│   ├── tests/             # Assessments and quizzes
│   ├── teachers/          # Teacher platform
│   ├── social/            # Friends, chat, forums
│   ├── gamification/      # Coins, badges, streaks
│   ├── translation/       # Translation tools
│   ├── payments/          # Subscriptions and billing
│   └── analytics/         # Statistics and reports
├── config/
│   ├── settings/
│   │   ├── base.py        # Base settings
│   │   ├── development.py # Development settings
│   │   └── production.py  # Production settings
│   ├── urls.py            # Main URL configuration
│   ├── wsgi.py            # WSGI configuration
│   └── asgi.py            # ASGI configuration
├── static/                # Static files (CSS, JS, images)
├── templates/             # HTML templates
├── media/                 # User uploads
├── requirements.txt       # Python dependencies
└── manage.py             # Django management script
```

## 🔧 Configuration

### Environment Variables

Key environment variables to configure:

- `SECRET_KEY`: Django secret key
- `DEBUG`: Enable/disable debug mode
- `DB_*`: Database configuration
- `REDIS_URL`: Redis connection URL
- `EMAIL_*`: Email configuration
- `STRIPE_*`: Stripe payment keys
- `OPENAI_API_KEY`: OpenAI API key
- `GOOGLE_APPLICATION_CREDENTIALS`: Google Cloud credentials

### Database Setup

For development, SQLite is used by default. For production:

1. Create PostgreSQL database
2. Update `.env` with database credentials
3. Run migrations: `python manage.py migrate`

### Redis Setup

Install and start Redis for caching and background tasks:

```bash
# Ubuntu/Debian
sudo apt-get install redis-server
sudo systemctl start redis

# macOS
brew install redis
brew services start redis

# Windows
# Download and install Redis from https://redis.io/download
```

## 📚 API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/api/docs/`
- API Schema: `http://localhost:8000/api/schema/`

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
python manage.py test

# Run specific app tests
python manage.py test apps.accounts

# Run with coverage
pip install coverage
coverage run --source='.' manage.py test
coverage report
coverage html
```

## 🚀 Deployment

### Production Setup

1. **Environment Setup**:
   ```bash
   export ENVIRONMENT=production
   export DEBUG=False
   ```

2. **Database**: Use PostgreSQL
3. **Static Files**: Configure AWS S3 or similar
4. **Web Server**: Use Gunicorn + Nginx
5. **Process Manager**: Use systemd or supervisor
6. **SSL**: Configure HTTPS with Let's Encrypt

### Docker Deployment

```bash
# Build image
docker build -t cefr-learning-platform .

# Run container
docker run -p 8000:8000 cefr-learning-platform
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Django Framework
- Django REST Framework
- OpenAI API
- Google Cloud Platform
- Stripe
- Tailwind CSS
- All contributors and users

## 📞 Support

For support, please email support@cefrlearning.com or create an issue on GitHub.

## 🔮 Roadmap

- [ ] Mobile apps (iOS/Android)
- [ ] Advanced AI features
- [ ] More language support
- [ ] Corporate training packages
- [ ] Offline mode
- [ ] Advanced analytics dashboard
- [ ] Integration with learning management systems

---

Built with ❤️ for English learners worldwide.
