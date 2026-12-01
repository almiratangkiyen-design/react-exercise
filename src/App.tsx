
import { useEffect, useState } from "react";
import "./App.css";

interface Post {
  id: number;
  user_id: number | null;
  message: string;
  created_at: string;
  updated_at?: string;
  user: {
    id: number;
    name: string;
  } | null;
}

const API_URL = "http://127.0.0.1:8000/api/posts";

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Laravel API error: ${response.status}`);
      }

      const data: Post[] = await response.json();
      setPosts(data);
    } catch (err) {
      console.error("Fetch posts error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to Laravel API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || submitting) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Unable to create post: ${response.status}`
        );
      }

      await fetchPosts();
      setMessage("");
    } catch (err) {
      console.error("Create post error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit post."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <main className="posts-container">
      <form className="post-form" onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What is happening?!"
          maxLength={280}
          rows={3}
          required
        />

        <div className="form-footer">
          <span className="character-count">
            {message.length}/280
          </span>

          <button
            type="submit"
            disabled={!message.trim() || submitting}
          >
            {submitting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>

      {error && <p className="error-message">{error}</p>}

      <section className="posts-list">
        {loading ? (
          <p className="status-message">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="status-message">
            No posts yet. Be the first to post!
          </p>
        ) : (
          posts.map((post) => (
            <article className="post-item" key={post.id}>
              <div className="post-header">
                <strong>
                  {post.user?.name || "Guest User"}
                </strong>

                <time>{formatDate(post.created_at)}</time>
              </div>

              <p className="post-message">{post.message}</p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
