import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useBlogData } from '../hooks/useBlogData';

export default function BlogDetail() {
  const { slug } = useParams();
  const { getPostBySlug, getCategoryById } = useBlogData();
  const post = getPostBySlug(slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const category = getCategoryById(post.category);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const paragraphs = post.content.split('\n\n');

  return (
    <article className="blog-detail">
      <div className="blog-detail__hero">
        <img src={post.image} alt={post.title} />
        <div className="blog-detail__hero-overlay">
          <div className="container">
            {category && (
              <Link to={`/categories/${category.id}`} className="blog-detail__category">
                {category.name}
              </Link>
            )}
            <h1 className="blog-detail__title">{post.title}</h1>
            <div className="blog-detail__meta">
              <span>By {post.author}</span>
              <span className="blog-detail__dot">·</span>
              <time dateTime={post.date}>{formattedDate}</time>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-detail__body container">
        <p className="blog-detail__excerpt">{post.excerpt}</p>

        <div className="blog-detail__content">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {post.tags.length > 0 && (
          <div className="blog-detail__tags">
            {post.tags.map((tag) => (
              <span key={tag} className="blog-detail__tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="blog-detail__nav">
          <Link to="/blog" className="btn btn--outline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </article>
  );
}
