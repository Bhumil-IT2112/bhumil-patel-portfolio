import React, { useEffect, useState } from 'react';
import './index.css';

import { profile } from './data/profile';
import { projects } from './data/projects';
import { experience } from './data/experience';
import { achievements } from './data/achievements';
import { certifications } from './data/certifications';

import ProfilePanel from './components/ProfilePanel';
import Navigation from './components/Navigation';
import ProjectCard from './components/ProjectCard';
import ExperienceCard from './components/ExperienceCard';
import AchievementCard from './components/AchievementCard';
import CertificationCard from './components/CertificationCard';

function App() {
  const [activeTab, setActiveTab] = useState('projects');

  // Apply dark mode on first render
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const dark = saved ? saved === 'dark' : true;
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <div className="project-list">
            {projects.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        );
      case 'experience':
        return (
          <div className="exp-list">
            {experience.map(e => <ExperienceCard key={e.id} experience={e} />)}
          </div>
        );
      case 'achievements':
        return (
          <div className="ach-grid">
            {achievements.map(a => <AchievementCard key={a.id} achievement={a} />)}
          </div>
        );
      case 'certifications':
        return (
          <div className="cert-grid">
            {certifications.map(c => <CertificationCard key={c.id} certification={c} />)}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <ProfilePanel profile={profile} />

      {/* RIGHT: single card containing nav + content */}
      <div className="right-panel">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;
