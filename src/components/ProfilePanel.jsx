import React from 'react';
import ThemeToggle from './ThemeToggle';
import ContactLinks from './ContactLinks';

const MapPinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ProfilePanel = ({ profile }) => (
  <div className="left-panel">
    <div className="profile-top">
      <div className="profile-top-left">
        <div className="avatar">
          <img
            src="/avatar.jpg"
            alt="Bhumil Patel — Software Developer profile photo"
            onError={e => {
              e.target.style.display = 'none';
              e.target.parentElement.textContent = 'BP';
            }}
          />
        </div>
        <div className="profile-name-block">
          <h1 className="profile-name">{profile.name}</h1>
          <p className="profile-title">{profile.title}</p>
        </div>
      </div>
      <ThemeToggle />
    </div>

    <p className="profile-location">
      <MapPinIcon /> {profile.location}
    </p>
    <p className="profile-intro">{profile.introduction}</p>

    <ContactLinks profile={profile} />

    <hr className="divider" />

    <h2 className="section-label">Education</h2>
    <div>
      {profile.education.map((edu, i) => (
        <div className="edu-item" key={i}>
          <p className="edu-degree">{edu.degree}</p>
          <p className="edu-inst">{edu.institution}</p>
          <p className="edu-date">{edu.date}</p>
          {edu.details.map((d, j) => (
            <p className="edu-cgpa" key={j}>{d}</p>
          ))}
        </div>
      ))}
    </div>

    <hr className="divider" />

    <h2 className="section-label">Technical Skills</h2>

    <div className="skill-group">
      <h3 className="skill-group-label">Languages</h3>
      <div className="skill-tags">
        {profile.skills.programming.map(s => <span className="skill-tag" key={s}>{s}</span>)}
      </div>
    </div>

    <div className="skill-group">
      <h3 className="skill-group-label">Frameworks</h3>
      <div className="skill-tags">
        {profile.skills.frameworks.map(s => <span className="skill-tag" key={s}>{s}</span>)}
      </div>
    </div>

    <div className="skill-group">
      <h3 className="skill-group-label">Databases</h3>
      <div className="skill-tags">
        {profile.skills.databases.map(s => <span className="skill-tag" key={s}>{s}</span>)}
      </div>
    </div>

    <div className="skill-group">
      <h3 className="skill-group-label">Tools</h3>
      <div className="skill-tags">
        {profile.skills.tools.map(s => <span className="skill-tag" key={s}>{s}</span>)}
      </div>
    </div>
  </div>
);

export default ProfilePanel;
