
import React, { useState, useEffect } from 'react';
import { getPost, storePost } from '../../api/post';
import './styles/post.css';
import PostCard from './PostCard';

export default function Post() {
    const [posts, setPosts] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [processing, setProcessing] = useState(false);

    // Fetch Posts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await getPost();
                setPosts(response.data.data || response.data);
            } catch (err) {
                console.error('Failed to load posts', err);
            }
        };

        fetchPosts();
    }, []);

    // Clear Error Message
    useEffect(() => {
        if (message.trim() && error === 'Post cannot be empty') {
            setError('');
        }
    }, [message, error]);

    // Submit Post
    const submit = async (e) => {
        e.preventDefault();

        if (!message.trim()) {
            setError('Post cannot be empty');
            return;
        }

        setProcessing(true);
        setError('');

        try {
            const response = await storePost({ message });

            const newPost = response.data.data || response.data;

            setPosts((prevPosts) => [
                newPost,
                ...prevPosts
            ]);

            setMessage('');

        } catch (err) {
            const errMsg =
                err.response?.data?.message ||
                'Failed to share post. Please try again.';

            setError(errMsg);

        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="post-container">

            <div className="post-card">

                <form onSubmit={submit} className="post-form">

                    <textarea
                        value={message}
                        placeholder="What is happening?!"
                        className="post-textarea"
                        onChange={(e) => setMessage(e.target.value)}
                        disabled={processing}
                    />

                    {error && (
                        <div className="post-error">
                            {error}
                        </div>
                    )}

                    <div className="post-footer">
                        <button
                            type="submit"
                            className="post-submit-btn"
                            disabled={processing || !message.trim()}
                        >
                            {processing ? 'Posting...' : 'Post'}
                        </button>
                    </div>

                </form>

            </div>

            <div className="post-feed-list">

                {posts.length > 0 ? (
                    posts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                        />
                    ))
                ) : (
                    <p className="no-posts">
                        No posts yet. Be the first to share!
                    </p>
                )}

            </div>

        </div>
    );
}
