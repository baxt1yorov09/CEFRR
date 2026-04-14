import axios from '../axios'
import API_ENDPOINTS from '../endpoints'

export const authService = {
  // Register new user
  register: async (userData) => {
    console.log('Sending registration data:', userData)  // Debug line
    try {
      const response = await axios.post(API_ENDPOINTS.AUTH.REGISTER, userData)
      console.log('Registration response:', response.data)  // Debug line
      return response.data
    } catch (error) {
      console.error('Registration error:', error)  // Debug line
      console.error('Error response:', error.response?.data)  // Debug line
      throw error
    }
  },

  // Login user
  login: async (credentials) => {
    const response = await axios.post(API_ENDPOINTS.AUTH.LOGIN, credentials)
    const { access, refresh, user } = response.data
    
    // Store tokens
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
    
    return { user, access, refresh }
  },

  // Logout user
  logout: async () => {
    try {
      await axios.post(API_ENDPOINTS.AUTH.LOGOUT)
    } finally {
      // Clear tokens even if request fails
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  },

  // Verify email with code
  verifyEmail: async (email, code) => {
    const response = await axios.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { email, code })
    const { access, refresh, user } = response.data
    
    // Store tokens after successful verification
    localStorage.setItem('accessToken', access)
    localStorage.setItem('refreshToken', refresh)
    
    return { user, access, refresh }
  },

  // Resend verification code
  resendVerificationCode: async (email) => {
    const response = await axios.post(API_ENDPOINTS.AUTH.RESEND_VERIFICATION, { email })
    return response.data
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await axios.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email })
    return response.data
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    const response = await axios.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
      token,
      new_password: newPassword,
    })
    return response.data
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await axios.get(API_ENDPOINTS.USERS.ME)
    return response.data
  },
}
