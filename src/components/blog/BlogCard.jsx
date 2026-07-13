import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post, category }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="blog-card">
      <Link to={`/blog/${post.slug}`} className="blog-card__image-link">
        <img src={post.image} alt={post.title} className="blog-card__image" />
        {post.featured && <span className="blog-card__badge">Featured</span>}
      </Link>
      <div className="blog-card__body">
        {category && (
          <Link to={`/categories/${category.id}`} className="blog-card__category">
            {category.name}
          </Link>
        )}
        <h3 className="blog-card__title">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="blog-card__excerpt">{post.excerpt}</p>
        <div className="blog-card__meta">
          <span>{post.author}</span>
          <span className="blog-card__dot">·</span>
          <time dateTime={post.date}>{formattedDate}</time>
        </div>
      </div>
    </article>
  );
}
