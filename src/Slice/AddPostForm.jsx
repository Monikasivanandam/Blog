import { useState } from "react";
import { useDispatch } from "react-redux";
import { postAdded } from "./PostsSLice";
import "../index.css"

const AddPostForm = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && body) {
      dispatch(postAdded(title, body));
      setTitle("");
      setBody("");
    } else {
      alert("Please fill out both fields");
    }
  };

  return (
    <section>
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Post Content"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <br />
        <button type="submit">Save Post</button>
      </form>
    </section>
  );
};

export default AddPostForm;
