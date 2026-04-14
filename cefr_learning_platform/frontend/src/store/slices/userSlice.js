import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    stats: null,
    settings: null,
    loading: false,
    error: null,
  },
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload
    },
    setStats: (state, action) => {
      state.stats = action.payload
    },
    setSettings: (state, action) => {
      state.settings = action.payload
    },
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
  setProfile,
  setStats,
  setSettings,
  updateProfile,
  setLoading,
  setError,
  clearError,
} = userSlice.actions

export default userSlice.reducer
