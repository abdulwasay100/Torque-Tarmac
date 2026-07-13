import React from 'react';
import BlogCard from './BlogCard';

export default function BlogGrid({ posts, getCategoryById }) {
  if (!posts.length) {
    return (
      <div className="blog-grid__empty">
        <p>No articles found. Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="blog-grid">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          post={post}
          category={getCategoryById(post.category)}
        />
      ))}
    </div>
  );
}
