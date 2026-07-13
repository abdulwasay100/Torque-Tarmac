import React from 'react';
import { useBlogData } from '../hooks/useBlogData';
import PageHero from '../components/ui/PageHero';

export default function About() {
  const { site } = useBlogData();

  return (
    <>
      <PageHero
        title="About Us"
        subtitle="The story behind the stories"
        backgroundImage="https://images.unsplash.com/photo-148529157115-f-1f7f0e0b0b0b?w=1600&q=80"
      />

      <section className="section container">
        <div className="about__intro">
          <h2 className="section__title">Who We Are</h2>
          <p className="about__text">{site.about}</p>
          <p className="about__text">{site.mission}</p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Our Team</h2>
            <p className="section__subtitle">The gearheads behind the content</p>
          </div>
          <div className="team-grid">
            {site.team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-card__avatar">
                  {member.name.charAt(0)}
                </div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
