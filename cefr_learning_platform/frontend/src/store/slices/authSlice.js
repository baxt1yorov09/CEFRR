import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../../api/services/authService'
import toast from 'react-hot-toast'

// Async thunks
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authService.login(credentials)
      toast.success('Logged in successfully!')
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed')
    }
  }
)

export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authService.register(userData)
      toast.success('Registration successful! Please verify your email.')
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed')
    }
  }
)

export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const user = await authService.getCurrentUser()
      return { user }
    } catch (error) {
      return rejectWithValue('Not authenticated')
    }
  }
)

export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout()
  toast.success('Logged out successfully')
})

export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async ({ email, code }, { rejectWithValue }) => {
    try {
      const data = await authService.verifyEmail(email, code)
      toast.success('Email verified successfully!')
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Email verification failed')
    }
  }
)

export const resendVerificationCode = createAsyncThunk(
  'auth/resendVerificationCode',
  async (email, { rejectWithValue }) => {
    try {
      const data = await authService.resendVerificationCode(email)
      toast.success('Verification code sent!')
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send verification code')
    }
  }
)

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setLoadingFalse: (state) => {
      state.loading = false
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true
      state.user = action.payload.user
      state.loading = false
      state.error = null
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.loading = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.loading = true
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false
        state.isAuthenticated = false
        state.user = null
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false
        state.user = null
      })
      // Verify Email
      .addCase(verifyEmail.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.loading = false
        if (state.user) {
          state.user.is_verified = true
        }
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Resend Verification Code
      .addCase(resendVerificationCode.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(resendVerificationCode.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(resendVerificationCode.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, setLoadingFalse } = authSlice.actions
export default authSlice.reducer
