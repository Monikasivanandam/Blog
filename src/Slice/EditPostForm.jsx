import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { postUpdated } from "./PostsSLice";

const EditPostForm = ({ postId, onCancel }) => {
  const post = useSelector((state) =>
    state.posts.find((p) => p.id === postId)
  );
  const dispatch = useDispatch();

  const [title, setTitle] = useState(post?.title || "");
  const [body, setBody] = useState(post?.body || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && body) {
      dispatch(postUpdated({ id: postId, title, body }));
      onCancel(); 
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Edit Post</h3>
      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Post Content"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <div style={{ marginTop: "10px" }}>
        <button type="submit">Save Changes</button>
        <button
          type="button"
          onClick={onCancel}
          style={{ marginLeft: "10px", background: "#ccc" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditPostForm;
