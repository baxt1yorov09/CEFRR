import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'

// Layouts
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import AdminLayout from './components/layout/AdminLayout'

// Route Guards
import PrivateRoute from './routes/PrivateRoute'
import PublicOnlyRoute from './routes/PublicOnlyRoute'
import AdminRoute from './routes/AdminRoute'

// Redux actions
import { checkAuth, setLoadingFalse } from './store/slices/authSlice'

// ==========================================
// PUBLIC PAGES (No authentication required)
// ==========================================
import LandingPage from './pages/public/LandingPage'
import AboutPage from './pages/public/AboutPage'
import PricingPage from './pages/public/PricingPage'
import ContactPage from './pages/public/ContactPage'
import BlogPage from './pages/public/BlogPage'
import BlogPostPage from './pages/public/BlogPostPage'
import PrivacyPage from './pages/public/PrivacyPage'
import TermsPage from './pages/public/TermsPage'
import HelpPage from './pages/public/HelpPage'
import SupportPage from './pages/public/SupportPage'

// ==========================================
// AUTH PAGES (Public only - redirect if logged in)
// ==========================================
import SignUpPage from './pages/auth/SignUpPage'
import SignInPage from './pages/auth/SignInPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import VerifyEmailPage from './pages/auth/VerifyEmailPage'
import OnboardingPage from './pages/auth/OnboardingPage'

// ==========================================
// MAIN APP PAGES (Authentication required)
// ==========================================
import DashboardPage from './pages/dashboard/DashboardPage'
import PlacementTestPage from './pages/tests/PlacementTestPage'
import RewardsPage from './pages/gamification/RewardsPage'

// Learning Section
import LessonsPage from './pages/lessons/LessonsPage'
import LessonDetailPage from './pages/lessons/LessonDetailPage'
import VocabularyPage from './pages/vocabulary/VocabularyPage'
import VocabularyPracticePage from './pages/vocabulary/VocabularyPracticePage'
import SpeakingPage from './pages/speaking/SpeakingPage'
import AIConversationPage from './pages/speaking/AIConversationPage'
import ReadingPage from './pages/reading/ReadingPage'
import ReadingArticlePage from './pages/reading/ReadingArticlePage'
import WritingPage from './pages/writing/WritingPage'
import EssayWriterPage from './pages/writing/EssayWriterPage'
import WritingExercisePage from './pages/writing/WritingExercisePage'
import ListeningPage from './pages/listening/ListeningPage'
import PodcastPlayerPage from './pages/listening/PodcastPlayerPage'

// Grammar Section
import GrammarTopicsPage from './pages/grammar/GrammarTopicsPage'
import GrammarTopicDetailPage from './pages/grammar/GrammarTopicDetailPage'
import GrammarExercisesPage from './pages/grammar/GrammarExercisesPage'
import GrammarTestPage from './pages/grammar/GrammarTestPage'
import GrammarProgressPage from './pages/grammar/GrammarProgressPage'
import GrammarChatPage from './pages/grammar/GrammarChatPage'

// Translation Section
import TranslationPage from './pages/translation/TranslationPage'

// Chatbot Section
import ChatbotPage from './pages/chatbot/ChatbotPage'

// Content Section
import MoviesPage from './pages/movies/MoviesPage'
import MovieDetailPage from './pages/movies/MovieDetailPage'
import MoviePlayerPage from './pages/movies/MoviePlayerPage'
import BooksPage from './pages/books/BooksPage'
import BookReaderPage from './pages/books/BookReaderPage'
import AudiobookPlayerPage from './pages/books/AudiobookPlayerPage'

// Tests Section
import TestsPage from './pages/tests/TestsPage'
import TestTakingPage from './pages/tests/TestTakingPage'
import TestResultsPage from './pages/tests/TestResultsPage'
import TestHistoryPage from './pages/tests/TestHistoryPage'

// Teachers Section
import TeachersPage from './pages/teachers/TeachersPage'
import TeacherProfilePage from './pages/teachers/TeacherProfilePage'
import BookLessonPage from './pages/teachers/BookLessonPage'
import MyLessonsPage from './pages/teachers/MyLessonsPage'
import LiveClassroomPage from './pages/teachers/LiveClassroomPage'

// Social Section
import FriendsPage from './pages/social/FriendsPage'
import UserProfilePage from './pages/social/UserProfilePage'
import MessagesPage from './pages/social/MessagesPage'
import GroupsPage from './pages/social/GroupsPage'
import GroupDetailPage from './pages/social/GroupDetailPage'
import ForumsPage from './pages/social/ForumsPage'
import ForumTopicPage from './pages/social/ForumTopicPage'
import LeaderboardPage from './pages/social/LeaderboardPage'

// Gamification
import AchievementsPage from './pages/gamification/AchievementsPage'
import CoinShopPage from './pages/gamification/CoinShopPage'

// Payment
import SubscriptionPage from './pages/payment/SubscriptionPage'
import CheckoutPage from './pages/payment/CheckoutPage'
import InvoicesPage from './pages/payment/InvoicesPage'

// Account
import MyProfilePage from './pages/profile/MyProfilePage'
import SettingsPage from './pages/settings/SettingsPage'
import AnalyticsPage from './pages/analytics/AnalyticsPage'
import CertificatesPage from './pages/certificates/CertificatesPage'

// ==========================================
// ADMIN PAGES (Admin only)
// ==========================================
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import UsersManagementPage from './pages/admin/UsersManagementPage'
import UserDetailPage from './pages/admin/UserDetailPage'
import ContentManagementPage from './pages/admin/ContentManagementPage'
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage'
import SupportTicketsPage from './pages/admin/SupportTicketsPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

// ==========================================
// UTILITY PAGES
// ==========================================
import NotFoundPage from './pages/utility/NotFoundPage'
import ServerErrorPage from './pages/utility/ServerErrorPage'
import MaintenancePage from './pages/utility/MaintenancePage'
import SearchResultsPage from './pages/utility/SearchResultsPage'
import NotificationsPage from './pages/utility/NotificationsPage'

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {  
  const dispatch = useDispatch()
  const { isAuthenticated, loading } = useSelector((state) => state.auth)

  // Check authentication on mount (only if token exists)
  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      dispatch(checkAuth())
    } else {
      // No token, set loading to false immediately
      dispatch(setLoadingFalse())
    }
  }, [dispatch])

  // Always set loading to false after mount
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setLoadingFalse())
    }, 100)
    return () => clearTimeout(timer)
  }, [dispatch])

  // Loading screen while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#22C55E',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Main Routes */}
      <Routes>
        {/* ==========================================
            PUBLIC ROUTES (No authentication required)
            ========================================== */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/writing/compose" element={<EssayWriterPage />} />
          <Route path="/writing/essay" element={<WritingPage />} />
          <Route path="/writing/exercise/:id" element={<WritingExercisePage />} />
        </Route>

        {/* ==========================================
            AUTH ROUTES (Public only - redirect if logged in)
            ========================================== */}
        <Route element={<PublicOnlyRoute />}>
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<SignInPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
        </Route>

        {/* ==========================================
            PROTECTED ROUTES (Auth required)
            ========================================== */}
        <Route element={<PrivateRoute />}>
          <Route element={<DashboardLayout />}>
            {/* Dashboard */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/placement-test" element={<PlacementTestPage />} />

            {/* Learning Section */}
            <Route path="/lessons" element={<LessonsPage />} />
            <Route path="/lessons/:id" element={<LessonDetailPage />} />
            <Route path="/vocabulary" element={<VocabularyPage />} />
            <Route path="/vocabulary/practice" element={<VocabularyPracticePage />} />
            <Route path="/speaking" element={<SpeakingPage />} />
            <Route path="/speaking/conversation/:id" element={<AIConversationPage />} />
            <Route path="/reading" element={<ReadingPage />} />
            <Route path="/reading/:id" element={<ReadingArticlePage />} />
            <Route path="/listening" element={<ListeningPage />} />
            <Route path="/listening/:id" element={<PodcastPlayerPage />} />
            <Route path="/listening/new" element={<PodcastPlayerPage />} />
            <Route path="/listening/daily-news" element={<PodcastPlayerPage />} />
            <Route path="/listening/podcast" element={<PodcastPlayerPage />} />
            <Route path="/listening/recommendations" element={<PodcastPlayerPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/books/:id" element={<BookReaderPage />} />
            <Route path="/audiobooks" element={<AudiobookPlayerPage />} />

            {/* Grammar Section */}
            <Route path="/grammar" element={<GrammarTopicsPage />} />
            <Route path="/grammar/:slug" element={<GrammarTopicDetailPage />} />
            <Route path="/grammar/:slug/exercises" element={<GrammarExercisesPage />} />
            <Route path="/grammar/:slug/test/:attemptId?" element={<GrammarTestPage />} />
            <Route path="/grammar/progress" element={<GrammarProgressPage />} />
            <Route path="/grammar/chat/:sessionId?" element={<GrammarChatPage />} />

            {/* Translation Section */}
            <Route path="/translation" element={<TranslationPage />} />

            {/* Chatbot Section */}
            <Route path="/chatbot" element={<ChatbotPage />} />

            {/* Content Section */}
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movies/:id" element={<MovieDetailPage />} />
            <Route path="/movies/:id/watch" element={<MoviePlayerPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/books/:id/read" element={<BookReaderPage />} />
            <Route path="/books/:id/listen" element={<AudiobookPlayerPage />} />

            {/* Tests Section */}
            <Route path="/tests" element={<TestsPage />} />
            <Route path="/tests/:id/take" element={<TestTakingPage />} />
            <Route path="/tests/:id/results/:attemptId" element={<TestResultsPage />} />
            <Route path="/tests/history" element={<TestHistoryPage />} />

            {/* Teachers Section */}
            <Route path="/teachers" element={<TeachersPage />} />
            <Route path="/teachers/:id" element={<TeacherProfilePage />} />
            <Route path="/teachers/:id/book" element={<BookLessonPage />} />
            <Route path="/my-lessons" element={<MyLessonsPage />} />
            <Route path="/classroom/:lessonId" element={<LiveClassroomPage />} />

            {/* Social Section */}
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/users/:id" element={<UserProfilePage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/groups/:id" element={<GroupDetailPage />} />
            <Route path="/forums" element={<ForumsPage />} />
            <Route path="/forums/:category/:topicId" element={<ForumTopicPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />

            {/* Gamification */}
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/coins" element={<CoinShopPage />} />
            <Route path="/rewards" element={<RewardsPage />} />

            {/* Payment */}
            <Route path="/subscription" element={<SubscriptionPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/invoices" element={<InvoicesPage />} />

            {/* Account */}
            <Route path="/profile" element={<MyProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/certificates" element={<CertificatesPage />} />

            {/* Utility */}
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
          </Route>
        </Route>

        {/* ==========================================
            ADMIN ROUTES (Admin only)
            ========================================== */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<UsersManagementPage />} />
            <Route path="/admin/users/:id" element={<UserDetailPage />} />
            <Route path="/admin/content" element={<ContentManagementPage />} />
            <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
            <Route path="/admin/support" element={<SupportTicketsPage />} />
            <Route path="/admin/settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>

        {/* ==========================================
            ERROR PAGES
            ========================================== */}
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
