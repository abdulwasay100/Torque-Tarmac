import React, { useState } from 'react';
import { useBlogData } from '../hooks/useBlogData';
import PageHero from '../components/ui/PageHero';
import BlogGrid from '../components/blog/BlogGrid';
import CategoryFilter from '../components/blog/CategoryFilter';

export default function BlogListing() {
  const { categories, getCategoryById, searchPosts } = useBlogData();
  const [search, setSearch] = useState('');

  const filteredPosts = searchPosts(search);

  return (
    <>
      <PageHero
        title="The Blog"
        subtitle="Reviews, restorations, racing, and everything in between"
      />

      <section className="section container">
        <div className="blog-listing__toolbar">
          <CategoryFilter categories={categories} />
          <div className="search-box">
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box__input"
              aria-label="Search articles"
            />
          </div>
        </div>

        <p className="blog-listing__count">
          {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
        </p>

        <BlogGrid posts={filteredPosts} getCategoryById={getCategoryById} />
      </section>
    </>
  );
}
