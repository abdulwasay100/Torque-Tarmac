import React from 'react';
import { Link } from 'react-router-dom';

export default function PageHero({ title, subtitle, backgroundImage, children }) {
  const style = backgroundImage
    ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url(${backgroundImage})` }
    : undefined;

  return (
    <section className="page-hero" style={style}>
      <div className="page-hero__content container">
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export function Button({ to, children, variant = 'primary', onClick, type = 'button' }) {
  const className = `btn btn--${variant}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  );
}
