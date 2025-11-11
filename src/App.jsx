import React from 'react';
import AddPostForm from './Slice/AddPostForm';
import PostsList from './Slice/PostListSlice';

const App = () => {
  return (
 <main style={{ maxWidth: "600px", margin: "auto" }}>      <h1>Redux Toolkit Blog</h1>
      <AddPostForm />
      <PostsList />
    </main>
  );
};

export default App;
