import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://blog-app-backend-0rbk.onrender.com/api";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});
  const [commentAuthors, setCommentAuthors] = useState({});
  const [commentContents, setCommentContents] = useState({});

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/posts`);

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch comments for a post
  const fetchComments = async (postId) => {
    try {
      const response = await fetch(`${API_URL}/comments/${postId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch comments");
      }

      const data = await response.json();

      setComments((previous) => ({
        ...previous,
        [postId]: data,
      }));
    } catch (error) {
      console.error(error.message);
    }
  };

  // Initial posts fetch
  useEffect(() => {
    let ignore = false;

    const loadPosts = async () => {
      try {
        const response = await fetch(`${API_URL}/posts`);

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();

        if (!ignore) {
          setPosts(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      ignore = true;
    };
  }, []);

  // Fetch comments whenever posts change
  useEffect(() => {
    posts.forEach((post) => {
      fetchComments(post.id);
    });
  }, [posts]);

  // Create post
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      setTitle("");
      setContent("");
      await fetchPosts();
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit post
  const handleEdit = async (post) => {
    const newTitle = window.prompt("Enter new title:", post.title);

    if (newTitle === null || !newTitle.trim()) return;

    const newContent = window.prompt("Enter new content:", post.content);

    if (newContent === null || !newContent.trim()) return;

    try {
      const response = await fetch(`${API_URL}/posts/${post.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle.trim(),
          content: newContent.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      await fetchPosts();
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete post
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      await fetchPosts();
    } catch (error) {
      alert(error.message);
    }
  };

  // Add comment
  const handleAddComment = async (postId) => {
    const author_name = commentAuthors[postId] || "";
    const commentContent = commentContents[postId] || "";

    if (!author_name.trim() || !commentContent.trim()) {
      alert("Please enter your name and comment.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/comments/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: author_name.trim(),
          content: commentContent.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add comment");
      }

      setCommentAuthors((previous) => ({
        ...previous,
        [postId]: "",
      }));

      setCommentContents((previous) => ({
        ...previous,
        [postId]: "",
      }));

      await fetchComments(postId);
      await fetchPosts();
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete comment
  const handleDeleteComment = async (commentId, postId) => {
    if (!window.confirm("Delete this comment?")) return;

    try {
      const response = await fetch(`${API_URL}/comments/${commentId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete comment");
      }

      await fetchComments(postId);
      await fetchPosts();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>My Blog</h1>
        <p>Share your thoughts with the world.</p>
      </header>

      <main>
        <section className="create-section">
          <h2>Create New Post</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Write your content..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="5"
            />

            <button type="submit">Publish Post</button>
          </form>
        </section>

        <section className="posts-section">
          <h2>Recent Posts</h2>

          {loading ? (
            <p>Loading posts...</p>
          ) : posts.length === 0 ? (
            <p>No posts yet. Create your first post!</p>
          ) : (
            posts.map((post) => (
              <article className="post-card" key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>

                <small>Comments: {post.comment_count}</small>

                <div className="post-actions">
                  <button onClick={() => handleEdit(post)}>
                    Edit Post
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete Post
                  </button>
                </div>

                <div className="comments-section">
                  <h4>Comments</h4>

                  {(comments[post.id] || []).map((comment) => (
                    <div className="comment-card" key={comment.id}>
                      <strong>{comment.author_name}</strong>
                      <p>{comment.content}</p>

                      <button
                        className="delete-button"
                        onClick={() =>
                          handleDeleteComment(comment.id, post.id)
                        }
                      >
                        Delete Comment
                      </button>
                    </div>
                  ))}

                  <input
                    type="text"
                    placeholder="Your name"
                    value={commentAuthors[post.id] || ""}
                    onChange={(e) =>
                      setCommentAuthors((previous) => ({
                        ...previous,
                        [post.id]: e.target.value,
                      }))
                    }
                  />

                  <textarea
                    placeholder="Write a comment..."
                    rows="3"
                    value={commentContents[post.id] || ""}
                    onChange={(e) =>
                      setCommentContents((previous) => ({
                        ...previous,
                        [post.id]: e.target.value,
                      }))
                    }
                  />

                  <button onClick={() => handleAddComment(post.id)}>
                    Add Comment
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;