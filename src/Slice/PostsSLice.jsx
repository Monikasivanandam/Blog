import { createSlice, nanoid } from "@reduxjs/toolkit";
import "../index.css"

const PostsSlice = createSlice({
  name: "posts",
  initialState: [
    { id: "1", title: "Redux-Toolkit", body: "Perfect state management combo.", likes: 5 },
  ],
  reducers: {
    postAdded: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(title, body) {
        return {
          payload: {
            id: nanoid(),
            title,
            body,
            likes: 0,
          },
        };
      },
    },
    postLiked(state, action) {
      const post = state.find((p) => p.id === action.payload);
      if (post) post.likes++;
    },
    postDeleted(state, action) {
      return state.filter((p) => p.id !== action.payload);
    },
    postUpdated(state, action) {
      const { id, title, body } = action.payload;
      const existingPost = state.find((p) => p.id === id);
      if (existingPost) {
        existingPost.title = title;
        existingPost.body = body;
      }
    },
  },
});

export const { postAdded, postLiked, postDeleted, postUpdated } = PostsSlice.actions;
export default PostsSlice.reducer;
