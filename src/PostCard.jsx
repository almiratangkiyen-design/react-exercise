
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

                const fetchedPosts =
                    response.data?.data || response.data;

                setPosts(Array.isArray(fetchedPosts) ? fetchedPosts : []);
            } catch (err) {
                console.error('Failed to load posts:', err);
                setError('Failed to load posts. Please try again.');
            }
        };

        fetchPosts();
    }, []);

    // Submit Post
    const submit = async (e) => {
        e.preventDefault();

        if (!message.trim()) {
            setError('Post cannot be empty.');
            return;
        }

        setProcessing(true);
        setError('');

        try {
            const response = await storePost({
                message: message.trim()
            });

            const newPost =
                response.data?.data || response.data;

            setPosts((prevPosts) => [
                newPost,
                ...prevPosts
            ]);

            setMessage('');

        } catch (err) {
            console.error('Failed to submit post:', err);

            const errMsg =
                err.response?.data?.message ||
                'Failed to create post. Please try again.';

            setError(errMsg);

        } finally {
            setProcessing(false);
        }
    };

    // Clear Error Message
    useEffect(() => {
        if (message.trim() && error === 'Post cannot be empty.') {
            setError('');
        }
    }, [message, error]);

    return (
        <div className="post-container">

            <h2>Posts</h2>

            <form className="post-form" onSubmit={submit}>

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What's on your mind?"
                    disabled={processing}
                />

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={processing}>
                    {processing ? 'Processing...' : 'Post'}
                </button>

            </form>

            <div className="post-list">

                {posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                    />
                ))}

            </div>

        </div>
    );
}
