import { createSlice } from '@reduxjs/toolkit'

const vocabularySlice = createSlice({
  name: 'vocabulary',
  initialState: {
    words: [],
    myWords: [],
    flashcards: [],
    reviewWords: [],
    loading: false,
    error: null,
  },
  reducers: {
    setWords: (state, action) => {
      state.words = action.payload
    },
    setMyWords: (state, action) => {
      state.myWords = action.payload
    },
    setFlashcards: (state, action) => {
      state.flashcards = action.payload
    },
    setReviewWords: (state, action) => {
      state.reviewWords = action.payload
    },
    addWord: (state, action) => {
      state.myWords.push(action.payload)
    },
    removeWord: (state, action) => {
      state.myWords = state.myWords.filter(word => word.id !== action.payload)
    },
    updateWord: (state, action) => {
      const { id, updates } = action.payload
      const word = state.myWords.find(w => w.id === id)
      if (word) {
        Object.assign(word, updates)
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
  setWords,
  setMyWords,
  setFlashcards,
  setReviewWords,
  addWord,
  removeWord,
  updateWord,
  setLoading,
  setError,
  clearError,
} = vocabularySlice.actions

export default vocabularySlice.reducer
