import api from '../axios';
import API_ENDPOINTS from '../endpoints';

export const translationService = {
  // Translate text
  translate: (data) => {
    return api.post('/api/v1/translation/translate/', data);
  },

  // Image OCR translation
  translateImage: (formData) => {
    return api.post('/api/v1/translation/image-ocr/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Document translation
  translateDocument: (formData) => {
    return api.post('/api/v1/translation/document/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get translation history
  getHistory: () => {
    return api.get('/api/v1/translation/history/');
  },

  // Save phrase to phrasebook
  savePhrase: (data) => {
    return api.post('/api/v1/translation/save-phrase/', data);
  },

  // Get phrasebook
  getPhrasebook: () => {
    return api.get('/api/v1/translation/phrasebook/');
  },

  // Update phrase
  updatePhrase: (id, data) => {
    return api.put(`/api/v1/translation/phrasebook/${id}/`, data);
  },

  // Delete phrase
  deletePhrase: (id) => {
    return api.delete(`/api/v1/translation/phrasebook/${id}/`);
  },

  // Create collection
  createCollection: (data) => {
    return api.post('/api/v1/translation/collections/', data);
  },

  // Get collections
  getCollections: () => {
    return api.get('/api/v1/translation/collections/');
  },

  // Search phrases
  searchPhrases: (query) => {
    return api.get(`/api/v1/translation/phrasebook/?search=${query}`);
  },

  // Download translated document
  downloadDocument: (id, format) => {
    return api.get(`/api/v1/translation/document/${id}/download/?format=${format}`, {
      responseType: 'blob',
    });
  },

  // Clear history
  clearHistory: () => {
    return api.delete('/api/v1/translation/history/');
  },
};
