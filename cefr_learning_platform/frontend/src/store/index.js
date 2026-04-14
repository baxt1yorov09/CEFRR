import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import userReducer from './slices/userSlice'
import lessonReducer from './slices/lessonSlice'
import vocabularyReducer from './slices/vocabularySlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    lessons: lessonReducer,
    vocabulary: vocabularyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export default store