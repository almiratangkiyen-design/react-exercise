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
                console.error("Failed to load posts", err);
            }
        };

        fetchPosts();
    }, []);
    const submit = async (e) => {
        e.preventDefault();
    }
    if (!message.trim()) {
        setError('cannot be');
        return;
    }

    setProcessing(true);
    setError('');

    try {
        const response = await StorePost({mesage});
        const newPost = response.data.data || response.data;
        
        SetPosts(prevPosts) = newposts, ...prevPosts]);
        setmessage('');

       catch (err) {
        const errMsg
       }
    }

    // Clear Error Message
    useEffect(() => {
        if (message.trim() && error === 'Post cannot be empty') {
            setError('');
        }
    }, [message, error]);

    return (
        <div className="post-container">

            <h2>Posts</h2>

            <div className="post-form">

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What's on your mind?"
                />

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                <button disabled={processing}>
                    {processing ? 'Processing...' : 'Post'}
                </button>

            </div>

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