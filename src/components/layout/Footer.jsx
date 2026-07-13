import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogData } from '../../hooks/useBlogData';

export default function Footer() {
  const { site, categories } = useBlogData();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <h3 className="footer__title">{site.title}</h3>
          <p className="footer__tagline">{site.tagline}</p>
        </div>

        <div className="footer__links">
          <h4>Explore</h4>
          <Link to="/blog">All Articles</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__links">
          <h4>Categories</h4>
          {categories.map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.id}`}>
              {cat.name}
            </Link>
          ))}
        </div>

        <div className="footer__contact">
          <h4>Get in Touch</h4>
          <p>{site.contact.email}</p>
          <p>{site.contact.phone}</p>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {year} {site.title}. All rights reserved.</p>
      </div>
    </footer>
  );
}
