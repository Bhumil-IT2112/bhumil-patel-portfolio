import React from 'react';

const ExperienceCard = ({ experience }) => (
  <div className="exp-card">
    <div className="exp-inner">
      <div className="exp-top">
        <h3 className="exp-title">{experience.title}</h3>
        <span className="exp-date">{experience.date}</span>
      </div>
      <p className="exp-company">{experience.company}</p>
      <p className="exp-desc">{experience.description}</p>
      <div className="tech-tags">
        {experience.technologies.map(t => <span className="tech-tag" key={t}>{t}</span>)}
      </div>
    </div>
  </div>
);

export default ExperienceCard;
