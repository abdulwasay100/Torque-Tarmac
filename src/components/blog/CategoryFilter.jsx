import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryFilter({ categories, activeCategory }) {
  return (
    <div className="category-filter">
      <Link
        to="/blog"
        className={`category-filter__pill ${!activeCategory ? 'category-filter__pill--active' : ''}`}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          to={`/categories/${cat.id}`}
          className={`category-filter__pill ${activeCategory === cat.id ? 'category-filter__pill--active' : ''}`}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}
