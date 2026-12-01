import React, { useCallback, useEffect, useState } from 'react';
import { getPosts, createPost } from '../../api/post';
import Form from './Form';
import List from './List';
import './styles/post.css';

export default function Post() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async () => {
    try {
      const data = await getPosts();
      setPosts(data);
      setError('');
    } catch (err) {
      setError('Failed to load posts. Please make sure the Laravel server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Returns true when the post was saved so the form knows it can clear itself
  const handleSubmit = async (message) => {
    try {
      await createPost(message);
      await loadPosts();
      return true;
    } catch (err) {
      const data = err.response && err.response.data;
      const firstFieldError =
        data && data.errors ? Object.values(data.errors)[0][0] : null;
      setError(firstFieldError || (data && data.message) || 'Something went wrong while posting.');
      return false;
    }
  };

  return (
    <div className="post-page">
      <Form onSubmit={handleSubmit} />
      {error && <div className="post-error">{error}</div>}
      {loading ? <p className="post-status">Loading posts...</p> : <List posts={posts} />}
    </div>
  );
}
