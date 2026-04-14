import { createSlice } from '@reduxjs/toolkit'

const lessonSlice = createSlice({
  name: 'lessons',
  initialState: {
    lessons: [],
    currentLesson: null,
    progress: [],
    recommended: [],
    loading: false,
    error: null,
  },
  reducers: {
    setLessons: (state, action) => {
      state.lessons = action.payload
    },
    setCurrentLesson: (state, action) => {
      state.currentLesson = action.payload
    },
    setProgress: (state, action) => {
      state.progress = action.payload
    },
    setRecommended: (state, action) => {
      state.recommended = action.payload
    },
    updateLessonProgress: (state, action) => {
      const { lessonId, progress } = action.payload
      const lesson = state.progress.find(p => p.lesson_id === lessonId)
      if (lesson) {
        lesson.progress = progress
      } else {
        state.progress.push({ lesson_id: lessonId, progress })
      }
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
  setLessons,
  setCurrentLesson,
  setProgress,
  setRecommended,
  updateLessonProgress,
  setLoading,
  setError,
  clearError,
} = lessonSlice.actions

export default lessonSlice.reducer
