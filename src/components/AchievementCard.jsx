import React from 'react';

const AwardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const AchievementCard = ({ achievement }) => (
  <div className="ach-card">
    <div className="ach-icon"><AwardIcon /></div>
    <div>
      <p className="ach-title">{achievement.title}</p>
      <p className="ach-org">
        {achievement.organization}{achievement.date ? ` · ${achievement.date}` : ''}
      </p>
      <p className="ach-desc">{achievement.description}</p>
    </div>
  </div>
);

export default AchievementCard;
