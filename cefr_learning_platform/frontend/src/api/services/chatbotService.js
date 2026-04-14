import api from '../axios';
import API_ENDPOINTS from '../endpoints';

export const chatbotService = {
  // Start new conversation
  startConversation: (data) => {
    return api.post('/api/v1/chatbot/conversations/start/', data);
  },

  // Send message in conversation
  sendMessage: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/message/`, data);
  },

  // Get conversation details
  getConversation: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/`);
  },

  // End conversation
  endConversation: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/end/`, data);
  },

  // Get conversation history
  getHistory: () => {
    return api.get('/api/v1/chatbot/history/');
  },

  // Get AI personalities
  getPersonalities: () => {
    return api.get('/api/v1/chatbot/personalities/');
  },

  // Get available topics
  getTopics: () => {
    return api.get('/api/v1/chatbot/topics/');
  },

  // Get situations
  getSituations: () => {
    return api.get('/api/v1/chatbot/situations/');
  },

  // Start situation practice
  startSituation: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/situation/`, data);
  },

  // Voice input processing
  processVoiceInput: (audioBlob) => {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    
    return api.post('/api/v1/chatbot/voice/process/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get pronunciation feedback
  getPronunciationFeedback: (audioBlob, text) => {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    formData.append('text', text);
    
    return api.post('/api/v1/chatbot/pronunciation/feedback/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get conversation statistics
  getStats: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/stats/`);
  },

  // Rate conversation
  rateConversation: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/rate/`, data);
  },

  // Report issue
  reportIssue: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/report/`, data);
  },

  // Get user chatbot stats
  getUserStats: () => {
    return api.get('/api/v1/chatbot/stats/');
  },

  // Get achievements
  getAchievements: () => {
    return api.get('/api/v1/chatbot/achievements/');
  },

  // Get leaderboards
  getLeaderboards: () => {
    return api.get('/api/v1/chatbot/leaderboards/');
  },

  // Delete conversation
  deleteConversation: (conversationId) => {
    return api.delete(`/api/v1/chatbot/conversations/${conversationId}/`);
  },

  // Archive conversation
  archiveConversation: (conversationId) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/archive/`);
  },

  // Get archived conversations
  getArchivedConversations: () => {
    return api.get('/api/v1/chatbot/conversations/archived/');
  },

  // Restore archived conversation
  restoreConversation: (conversationId) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/restore/`);
  },

  // Export conversation
  exportConversation: (conversationId, format) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/export/?format=${format}`, {
      responseType: 'blob',
    });
  },

  // Get conversation suggestions
  getSuggestions: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/suggestions/`);
  },

  // Get learning recommendations
  getRecommendations: () => {
    return api.get('/api/v1/chatbot/recommendations/');
  },

  // Update user preferences
  updatePreferences: (data) => {
    return api.put('/api/v1/chatbot/preferences/', data);
  },

  // Get user preferences
  getPreferences: () => {
    return api.get('/api/v1/chatbot/preferences/');
  },

  // Get conversation summary
  getSummary: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/summary/`);
  },

  // Get vocabulary from conversation
  getVocabulary: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/vocabulary/`);
  },

  // Save vocabulary from conversation
  saveVocabulary: (conversationId, data) => {
    return api.post(`/api/v1/chatbot/conversations/${conversationId}/vocabulary/`, data);
  },

  // Get grammar corrections from conversation
  getCorrections: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/corrections/`);
  },

  // Get fluency score
  getFluencyScore: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/fluency/`);
  },

  // Get conversation insights
  getInsights: (conversationId) => {
    return api.get(`/api/v1/chatbot/conversations/${conversationId}/insights/`);
  },
};
