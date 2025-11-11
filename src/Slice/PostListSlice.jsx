import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { postLiked, postDeleted } from "./PostsSLice";
import EditPostForm from "./EditPostForm";
import "../index.css"

const PostsListlice = () => {
    const posts = useSelector((state) => state.posts);
    const dispatch = useDispatch();
    const [editingPostId, setEditingPostId] = useState(null);

    return (
        <section>
            <h2>Posts</h2>
            {posts.length === 0 ? (
                <p>No posts available.</p>
            ) : (
                posts.map((post) => (
                    <article key={post.id}>
                        {editingPostId === post.id ? (
                            <EditPostForm
                                postId={post.id}
                                onCancel={() => setEditingPostId(null)}
                            />
                        ) : (
                            <>
                                <h3>{post.title}</h3>
                                <p>{post.body}</p>
                                <p><i class="fa-sharp fa-solid fa-heart" style={{ color: " #e072ee" }}></i>{post.likes}</p>
                                <button onClick={() => dispatch(postLiked(post.id))}>Like</button>
                                <button onClick={() => setEditingPostId(post.id)}>Edit</button>
                                <button onClick={() => dispatch(postDeleted(post.id))}>
                                    Delete
                                </button>
                            </>
                        )}
                    </article>
                ))
            )}
        </section >
    );
};

export default PostsListlice;
