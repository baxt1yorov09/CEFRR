const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: 'auth/register/',
    LOGIN: 'auth/login/',
    LOGOUT: 'auth/logout/',
    REFRESH: 'auth/refresh/',
    VERIFY_EMAIL: 'auth/verify-email/',
    RESEND_VERIFICATION: 'auth/resend-verification/',
    FORGOT_PASSWORD: 'auth/reset-password/',
    RESET_PASSWORD: 'auth/reset-password-confirm/',
    CHANGE_PASSWORD: 'auth/change-password/',
  },

  // Users
  USERS: {
    ME: 'auth/me/',
    PROFILE: 'auth/me/profile/',
    SETTINGS: 'auth/me/settings/',
    STATS: 'auth/me/stats/',
    DETAIL: (id) => `users/${id}/`,
    SEARCH: 'auth/search/',
  },

  // Lessons
  LESSONS: {
    LIST: 'lessons/',
    DETAIL: (id) => `lessons/${id}/`,
    START: (id) => `lessons/${id}/start/`,
    COMPLETE: (id) => `lessons/${id}/complete/`,
    MY_PROGRESS: 'lessons/my-progress/',
    RECOMMENDED: 'lessons/recommended/',
  },

  // Vocabulary
  VOCABULARY: {
    WORDS: 'vocabulary/words/',
    WORD_DETAIL: (id) => `vocabulary/words/${id}/`,
    MY_WORDS: 'vocabulary/my-words/',
    ADD_WORD: 'vocabulary/add-word/',
    REVIEW: 'vocabulary/review/',
    FLASHCARDS: 'vocabulary/flashcards/',
  },

  // Speaking
  SPEAKING: {
    CONVERSATIONS: 'speaking/conversations/',
    START_CONVERSATION: 'speaking/conversations/start/',
    SEND_MESSAGE: (id) => `speaking/conversations/${id}/send/`,
    ANALYZE_PRONUNCIATION: 'speaking/pronunciation/analyze/',
  },

  // Movies
  MOVIES: {
    LIST: 'movies/',
    DETAIL: (id) => `movies/${id}/`,
    WATCH: (id) => `movies/${id}/watch/`,
    VOCABULARY: (id) => `movies/${id}/vocabulary/`,
    QUIZ: (id) => `movies/${id}/quiz/`,
    // TMDB endpoints
    TMDB_POPULAR: 'movies/tmdb/popular/',
    TMDB_NOW_PLAYING: 'movies/tmdb/now-playing/',
    TMDB_TOP_RATED: 'movies/tmdb/top-rated/',
    TMDB_TV_POPULAR: 'movies/tmdb/tv-popular/',
    TMDB_SEARCH: 'movies/tmdb/search/',
    TMDB_MOVIE_DETAIL: (id) => `movies/tmdb/movie/${id}/`,
    TMDB_TV_DETAIL: (id) => `movies/tmdb/tv/${id}/`,
    TMDB_IMPORT_MOVIE: 'movies/tmdb/import-movie/',
    TMDB_IMPORT_TV: 'movies/tmdb/import-tv/',
  },

  // Books
  BOOKS: {
    LIST: 'books/',
    DETAIL: (id) => `books/${id}/`,
    READ: (id) => `books/${id}/read/`,
    PROGRESS: (id) => `books/${id}/progress/`,
  },

  // Tests
  TESTS: {
    LIST: 'tests/',
    DETAIL: (id) => `tests/${id}/`,
    START: (id) => `tests/${id}/start/`,
    SUBMIT: (id) => `tests/${id}/submit/`,
    ATTEMPTS: 'tests/attempts/',
    RESULTS: (id, attemptId) => `tests/${id}/results/${attemptId}/`,
  },

  // Teachers
  TEACHERS: {
    LIST: 'teachers/',
    DETAIL: (id) => `teachers/${id}/`,
    AVAILABILITY: (id) => `teachers/${id}/availability/`,
    BOOK_LESSON: 'teachers/lessons/book/',
    MY_LESSONS: 'teachers/lessons/',
  },

  // Social
  SOCIAL: {
    FRIENDS: 'social/friends/',
    FRIEND_REQUESTS: 'social/friends/requests/',
    SEND_REQUEST: 'social/friends/send-request/',
    ACCEPT_REQUEST: (id) => `social/friends/accept/${id}/`,
    CONVERSATIONS: 'social/conversations/',
    MESSAGES: (id) => `social/conversations/${id}/messages/`,
    SEND_MESSAGE: (id) => `social/conversations/${id}/send/`,
    GROUPS: 'social/groups/',
    GROUP_DETAIL: (id) => `social/groups/${id}/`,
    FORUMS: 'social/forums/',
    POST_DETAIL: (id) => `social/forums/posts/${id}/`,
  },

  // Gamification
  GAMIFICATION: {
    COINS_BALANCE: 'gamification/coins/balance/',
    COINS_TRANSACTIONS: 'gamification/coins/transactions/',
    BADGES: 'gamification/badges/',
    MY_BADGES: 'gamification/badges/my/',
    LEADERBOARD: 'gamification/leaderboard/',
    DAILY_GOALS: 'gamification/daily-goals/',
  },

  // Payments
  PAYMENTS: {
    SUBSCRIPTION: 'payments/subscription/',
    SUBSCRIBE: 'payments/subscribe/',
    CANCEL: 'payments/cancel-subscription/',
    INVOICES: 'payments/invoices/',
    VALIDATE_PROMO: 'payments/promo-code/validate/',
  },

  // Admin
  ADMIN: {
    DASHBOARD: 'admin/dashboard/',
    USERS: 'admin/users/',
    USER_DETAIL: (id) => `admin/users/${id}/`,
    CONTENT: 'admin/content/',
    ANALYTICS: 'admin/analytics/',
    SUPPORT: 'admin/support/',
  },

  // Grammar
  GRAMMAR: {
    TOPICS: 'grammar/topics/',
    TOPIC_DETAIL: (slug) => `grammar/topics/${slug}/`,
    TOPIC_EXERCISES: (slug) => `grammar/topics/${slug}/exercises/`,
    START_TOPIC: (slug) => `grammar/topics/${slug}/start/`,
    START_TEST: (slug) => `grammar/topics/${slug}/test/`,
    EXERCISE_SUBMIT: (exerciseId) => `grammar/exercises/${exerciseId}/submit/`,
    TEST_SUBMIT: (attemptId) => `grammar/tests/${attemptId}/submit/`,
    TEST_HISTORY: 'grammar/tests/history/',
    PROGRESS: 'grammar/progress/',
    CHAT: 'grammar/chat/',
    CHAT_SESSION: (sessionId) => `grammar/chat/${sessionId}/`,
  },
}

export default API_ENDPOINTS
