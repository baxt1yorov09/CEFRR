import axios from '../axios'
import API_ENDPOINTS from '../endpoints'

export const userService = {
  // Get user profile
  getProfile: async () => {
    const response = await axios.get(API_ENDPOINTS.USERS.PROFILE)
    return response.data
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await axios.patch(API_ENDPOINTS.USERS.PROFILE, profileData)
    return response.data
  },

  // Get user settings
  getSettings: async () => {
    const response = await axios.get(API_ENDPOINTS.USERS.SETTINGS)
    return response.data
  },

  // Update user settings
  updateSettings: async (settingsData) => {
    const response = await axios.patch(API_ENDPOINTS.USERS.SETTINGS, settingsData)
    return response.data
  },

  // Get user stats
  getStats: async () => {
    const response = await axios.get(API_ENDPOINTS.USERS.STATS)
    return response.data
  },

  // Search users
  searchUsers: async (query) => {
    const response = await axios.get(API_ENDPOINTS.USERS.SEARCH, { params: { q: query } })
    return response.data
  },

  // Get user detail by ID
  getUserDetail: async (id) => {
    const response = await axios.get(API_ENDPOINTS.USERS.DETAIL(id))
    return response.data
  },
}
