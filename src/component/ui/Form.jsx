import React, { useState } from 'react';
import Button from './Button';

export default function Form({ onSubmit }) {
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmed = message.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    const success = await onSubmit(trimmed);
    setIsSubmitting(false);

    // Clear the textarea only when the post was saved
    if (success) setMessage('');
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <textarea
        placeholder="What is happening?!"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={280}
        rows={4}
      />
      <Button type="submit" disabled={!message.trim() || isSubmitting}>
        {isSubmitting ? 'Posting...' : 'Post'}
      </Button>
    </form>
  );
}
