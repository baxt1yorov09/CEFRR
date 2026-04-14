import axios from '../axios'
import API_ENDPOINTS from '../endpoints'

export const lessonService = {
  // Get all lessons with filters
  getLessons: async (params = {}) => {
    const response = await axios.get(API_ENDPOINTS.LESSONS.LIST, { params })
    return response.data
  },

  // Get lesson detail
  getLessonDetail: async (id) => {
    const response = await axios.get(API_ENDPOINTS.LESSONS.DETAIL(id))
    return response.data
  },

  // Start lesson
  startLesson: async (id) => {
    const response = await axios.post(API_ENDPOINTS.LESSONS.START(id))
    return response.data
  },

  // Complete lesson
  completeLesson: async (id, data) => {
    const response = await axios.post(API_ENDPOINTS.LESSONS.COMPLETE(id), data)
    return response.data
  },

  // Get user progress
  getMyProgress: async () => {
    const response = await axios.get(API_ENDPOINTS.LESSONS.MY_PROGRESS)
    return response.data
  },

  // Get recommended lessons
  getRecommended: async () => {
    const response = await axios.get(API_ENDPOINTS.LESSONS.RECOMMENDED)
    return response.data
  },
}
