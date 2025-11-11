import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../Slice/PostsSLice'


export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
})
