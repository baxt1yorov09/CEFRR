import axios from 'axios'
import toast from 'react-hot-toast'

// Base URL from environment variable
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

// Create axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
})

// Request interceptor - Add token to every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}` 
    }
    
    console.log('Axios Request URL:', config.baseURL + config.url); // Debug
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    console.log('Axios Response:', response.config.url, response.status, response.data); // Debug
    return response
  },
  (error) => {
    console.error('Axios Error:', error.config?.url, error.response?.status, error.response?.data); // Debug
    
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      window.location.href = '/login'
    }
    
    return Promise.reject(error)
  }
)

export default axiosInstance
