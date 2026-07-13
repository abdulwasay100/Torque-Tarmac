import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBlogData } from '../hooks/useBlogData';
import PageHero from '../components/ui/PageHero';
import BlogGrid from '../components/blog/BlogGrid';

export default function Categories() {
  const { categoryId } = useParams();
  const {
    categories,
    getCategoryById,
    getPostsByCategory,
    getPostCountByCategory,
    getCategoryById: getCat,
  } = useBlogData();

  const activeCategory = categoryId ? getCategoryById(categoryId) : null;
  const posts = categoryId ? getPostsByCategory(categoryId) : [];

  if (categoryId && !activeCategory) {
    return (
      <section className="section container">
        <div className="not-found">
          <h2>Category Not Found</h2>
          <p>The category you're looking for doesn't exist.</p>
          <Link to="/categories" className="btn btn--primary">
            View All Categories
          </Link>
        </div>
      </section>
    );
  }

  if (activeCategory) {
    return (
      <>
        <PageHero
          title={activeCategory.name}
          subtitle={activeCategory.description}
          backgroundImage={activeCategory.image}
        />

        <section className="section container">
          <p className="blog-listing__count">
            {posts.length} article{posts.length !== 1 ? 's' : ''} in {activeCategory.name}
          </p>
          <BlogGrid posts={posts} getCategoryById={getCat} />
          <div className="categories__back">
            <Link to="/categories" className="btn btn--outline">
              ← All Categories
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Categories"
        subtitle="Explore articles by topic"
      />

      <section className="section container">
        <div className="category-grid category-grid--page">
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
      </section>
    </>
  );
}
