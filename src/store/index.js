import { configureStore, createSlice } from '@reduxjs/toolkit'

const KEYS = {
  bookings: 'wayfare',
  user: 'wayfare-user',
}

const loadStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota or private-mode write errors
  }
}

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: loadStorage(KEYS.bookings, []),
  reducers: {
    book: (state, action) => {
      state.unshift(action.payload)
    },
    cancel: (state, action) => {
      const booking = state.find(b => b.id === action.payload)
      if (booking) booking.cancelled = true
    },
  },
})

const userSlice = createSlice({
  name: 'user',
  initialState: loadStorage(KEYS.user, null),
  reducers: {
    signIn: (_state, action) => action.payload,
    signOut: () => null,
  },
})

export const { signIn, signOut } = userSlice.actions
export const { book, cancel } = bookingsSlice.actions

export const store = configureStore({
  reducer: {
    bookings: bookingsSlice.reducer,
    user: userSlice.reducer,
  },
})

store.subscribe(() => {
  const { bookings, user } = store.getState()
  saveStorage(KEYS.bookings, bookings)
  saveStorage(KEYS.user, user)
})
