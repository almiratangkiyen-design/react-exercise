import React from 'react';
import PostCard from './PostCard';

export default function List({ posts }) {
  if (posts.length === 0) {
    return <p className="post-status">No posts yet. Be the first to post!</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
