# CEFR English Learning Platform 🎓

A comprehensive, AI-powered English learning platform following CEFR standards (A1-C2) with modern React frontend and Django backend.

## 🌟 Features

### 🎯 Core Learning Modules
- **AI Speaking Practice** - Real-time conversations with AI tutors
- **Interactive Movies** - Learn with dual subtitles and vocabulary extraction  
- **Smart Vocabulary** - Spaced repetition flashcards with visual learning
- **Grammar Mastery** - Interactive exercises with instant feedback
- **Reading Comprehension** - Graded articles with progress tracking
- **Writing Practice** - AI-powered essay evaluation and feedback

### 👥 Social Learning
- **Live Teachers** - 1-on-1 tutoring sessions
- **Study Groups** - Collaborative learning environments
- **Friend System** - Connect and learn with peers
- **Leaderboards** - Gamified competition and motivation

### 🎮 Gamification
- **Coin System** - Earn rewards for achievements
- **XP Points** - Level up with experience
- **Streaks** - Daily learning consistency
- **Badges** - 100+ achievement badges
- **Certificates** - Official CEFR certifications

### 💳 Premium Features
- **Unlimited Access** - All lessons and content
- **AI Tutors** - 24/7 personalized learning
- **Priority Support** - Fast response times
- **No Ads** - Uninterrupted learning experience

## 🏗️ Architecture

### Backend (Django)
```
cefr_learning_platform/
├── config/                 # Django settings and URLs
├── apps/
│   ├── accounts/          # User management & authentication
│   ├── learning/          # Lessons & progress tracking
│   ├── vocabulary/        # Flashcards & spaced repetition
│   ├── speaking/          # AI conversation & pronunciation
│   ├── reading/           # Articles & comprehension
│   ├── movies/            # Interactive movie learning
│   ├── books/             # E-books & audiobooks
│   ├── tests/             # Assessments & certifications
│   ├── teachers/          # Live tutoring platform
│   ├── social/            # Friends, groups, messaging
│   ├── gamification/      # Coins, XP, achievements
│   ├── payments/          # Subscriptions & billing
│   └── analytics/         # User insights & reporting
├── static/                # CSS, JS, images
├── media/                 # User uploads
└── templates/             # HTML templates
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   └── layout/       # Layout components
│   ├── pages/
│   │   ├── public/       # Landing, pricing, about
│   │   ├── auth/         # Login, signup, verification
│   │   ├── dashboard/    # Main dashboard
│   │   ├── lessons/      # Learning modules
│   │   ├── speaking/     # Speaking practice
│   │   ├── movies/       # Movie learning
│   │   ├── books/        # Book reading
│   │   ├── tests/        # Assessments
│   │   ├── teachers/     # Tutor platform
│   │   ├── social/       # Social features
│   │   └── payment/      # Subscription management
│   ├── store/            # Redux state management
│   ├── api/              # API services
│   ├── utils/            # Helper functions
│   └── styles/           # Tailwind CSS + custom styles
```

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- Redis 6+

### Backend Setup

1. **Clone and setup virtual environment**
```bash
git clone <repository-url>
cd cefr_learning_platform
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Environment configuration**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Database setup**
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

5. **Start development server**
```bash
python manage.py runserver
```

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

## 📊 Technology Stack

### Backend
- **Framework**: Django 5.0 with Django REST Framework
- **Database**: PostgreSQL with Redis caching
- **Authentication**: JWT tokens with refresh mechanism
- **Real-time**: Django Channels with WebSockets
- **Background Tasks**: Celery with Redis broker
- **AI Integration**: OpenAI API, Google Cloud Speech
- **File Storage**: AWS S3 (configurable)
- **Payments**: Stripe integration

### Frontend
- **Framework**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Headless UI + Lucide icons
- **Charts**: Recharts for analytics
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast

### DevOps & Deployment
- **Containerization**: Docker support
- **Web Server**: Gunicorn with Nginx
- **Static Files**: WhiteNoise for development
- **Monitoring**: Sentry integration
- **Testing**: Pytest + Factory Boy
- **Documentation**: drf-spectacular (OpenAPI)

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) - Trust, learning, professionalism
- **Secondary**: Orange (#F59E0B) - Energy, motivation, achievement  
- **Success**: Green (#22C55E) - Correct answers, achievements
- **Error**: Red (#EF4444) - Errors, warnings
- **Neutral**: Gray scale (#F9FAFB to #111827)

### Typography
- **Display**: Plus Jakarta Sans (headings)
- **Body**: Inter (readable, clean)
- **Monospace**: JetBrains Mono (code)

### Components
- **Buttons**: Multiple variants (primary, secondary, ghost, danger)
- **Cards**: Interactive, gradient, glassmorphism
- **Forms**: Floating labels, validation states
- **Modals**: Backdrop blur, smooth animations
- **Notifications**: Toast with auto-dismiss

## 📱 Responsive Design

- **Mobile First**: 320px to 4K+ support
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1023px  
  - Desktop: 1024px+
- **Touch Friendly**: 44px minimum tap targets
- **Dark Mode**: Complete theme support

## 🔧 Configuration

### Environment Variables
```bash
# Django Settings
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_NAME=cefr_learning
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432

# Redis
REDIS_URL=redis://localhost:6379/0

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password

# External APIs
OPENAI_API_KEY=your-openai-key
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
GOOGLE_APPLICATION_CREDENTIALS=path/to/credentials.json

# AWS S3 (optional)
USE_S3=False
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_STORAGE_BUCKET_NAME=your-bucket
```

## 🧪 Testing

### Backend Tests
```bash
# Run all tests
python manage.py test

# Run specific app tests
python manage.py test apps.learning

# Run with coverage
coverage run --source='.' manage.py test
coverage report
```

### Frontend Tests
```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📈 Performance

### Optimization Features
- **Database**: Optimized queries, indexing, connection pooling
- **Caching**: Redis for sessions, API responses, computed data
- **Frontend**: Code splitting, lazy loading, image optimization
- **Static Files**: CDN support, compression, browser caching
- **API**: Pagination, filtering, rate limiting

### Monitoring
- **Error Tracking**: Sentry integration
- **Performance**: Django Debug Toolbar (dev)
- **Analytics**: Custom dashboard with user insights
- **Logging**: Structured logging with levels

## 🔒 Security

### Implemented Features
- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based permissions
- **Data Validation**: DRF serializers with custom validators
- **CSRF Protection**: Django middleware
- **SQL Injection**: Django ORM protection
- **XSS Protection**: Content Security Policy
- **Rate Limiting**: Per-endpoint throttling
- **File Upload**: Type and size validation

### Best Practices
- **Environment Variables**: Sensitive data in .env
- **HTTPS**: Production SSL/TLS
- **Password Policies**: Strong password requirements
- **Session Management**: Secure cookie settings
- **API Security**: CORS configuration, authentication

## 🚀 Deployment

### Development
```bash
# Backend
python manage.py runserver

# Frontend  
npm run dev
```

### Production
```bash
# Collect static files
python manage.py collectstatic --noinput

# Start with Gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000

# Build frontend
cd frontend
npm run build
```

### Docker Support
```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f
```

## 📚 API Documentation

API documentation is available at `/api/docs/` (Swagger UI) and `/api/redoc/` (ReDoc) when running the development server.

### Key Endpoints
- `POST /api/v1/auth/login/` - User authentication
- `GET /api/v1/lessons/` - List lessons
- `POST /api/v1/speaking/conversations/start/` - Start AI conversation
- `GET /api/v1/movies/` - Browse movie library
- `POST /api/v1/tests/{id}/take/` - Start assessment

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines
- Follow PEP 8 for Python code
- Use ESLint for JavaScript/React
- Write tests for new features
- Update documentation
- Keep commits atomic and descriptive

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Django Team** - Excellent web framework
- **Tailwind CSS** - Utility-first CSS framework
- **OpenAI** - AI integration capabilities
- **Google Cloud** - Speech and text services
- **Stripe** - Payment processing

## 📞 Support

For support and questions:
- 📧 Email: support@cefrlearning.com
- 💬 Discord: [Community Server]
- 📖 Documentation: [Wiki]
- 🐛 Issues: [GitHub Issues]

---

**Built with ❤️ for English learners worldwide**
