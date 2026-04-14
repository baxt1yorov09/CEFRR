import api from '../axios';
import API_ENDPOINTS from '../endpoints';

export const grammarService = {
  // Get all grammar topics
  getTopics: (params = {}) => {
    return api.get(API_ENDPOINTS.GRAMMAR.TOPICS, { params });
  },

  // Get topic details
  getTopic: (slug) => {
    return api.get(API_ENDPOINTS.GRAMMAR.TOPIC_DETAIL(slug));
  },

  // Get topic exercises
  getTopicExercises: (slug) => {
    return api.get(API_ENDPOINTS.GRAMMAR.TOPIC_EXERCISES(slug));
  },

  // Start learning a topic
  startTopic: (slug) => {
    return api.post(API_ENDPOINTS.GRAMMAR.START_TOPIC(slug));
  },

  // Start a test for a topic
  startTest: (slug) => {
    return api.post(API_ENDPOINTS.GRAMMAR.START_TEST(slug));
  },

  // Submit exercise answer
  submitExercise: (exerciseId, data) => {
    return api.post(API_ENDPOINTS.GRAMMAR.EXERCISE_SUBMIT(exerciseId), data);
  },

  // Submit test answers
  submitTest: (attemptId, data) => {
    return api.post(API_ENDPOINTS.GRAMMAR.TEST_SUBMIT(attemptId), data);
  },

  // Get test history
  getTestHistory: () => {
    return api.get(API_ENDPOINTS.GRAMMAR.TEST_HISTORY);
  },

  // Get grammar progress
  getProgress: () => {
    return api.get(API_ENDPOINTS.GRAMMAR.PROGRESS);
  },

  // Chat with AI assistant
  startChatSession: (data) => {
    return api.post(API_ENDPOINTS.GRAMMAR.CHAT_START, data);
  },

  sendMessage: (sessionId, data) => {
    return api.post(API_ENDPOINTS.GRAMMAR.CHAT_MESSAGE(sessionId), data);
  },

  // Get chat sessions
  getChatSessions: () => {
    return api.get(API_ENDPOINTS.GRAMMAR.CHAT_SESSIONS);
  },
};
