import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogData } from '../hooks/useBlogData';
import PageHero, { Button } from '../components/ui/PageHero';
import BlogGrid from '../components/blog/BlogGrid';

export default function Home() {
  const { site, categories, getFeaturedPosts, getLatestPosts, getCategoryById, getPostCountByCategory } =
    useBlogData();

  const featured = getFeaturedPosts();
  const latest = getLatestPosts(3);

  return (
    <>
      <PageHero
        title={site.title}
        subtitle={site.tagline}
        backgroundImage="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80"
      >
        <div className="page-hero__actions">
          <Button to="/blog">Read the Blog</Button>
          <Button to="/categories" variant="outline">
            Browse Categories
          </Button>
        </div>
      </PageHero>

      <section className="section container">
        <div className="section__header">
          <h2 className="section__title">Featured Stories</h2>
          <p className="section__subtitle">Hand-picked articles from our editors</p>
        </div>
        <BlogGrid posts={featured} getCategoryById={getCategoryById} />
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Browse by Category</h2>
            <p className="section__subtitle">Find the content that fuels your passion</p>
          </div>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/categories/${cat.id}`} className="category-card">
                <img src={cat.image} alt={cat.name} className="category-card__image" />
                <div className="category-card__overlay">
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                  <span className="category-card__count">
                    {getPostCountByCategory(cat.id)} articles
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__header">
          <h2 className="section__title">Latest Articles</h2>
          <Link to="/blog" className="section__link">
            View all →
          </Link>
        </div>
        <BlogGrid posts={latest} getCategoryById={getCategoryById} />
      </section>
    </>
  );
}
