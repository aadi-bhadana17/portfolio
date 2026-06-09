import React from 'react';

const AchievementCard = ({ achievement }) => {
  return (
    <div className="achievement-card">
      <div className="achievement-icon">🏆</div>
      <p className="achievement-text">{achievement}</p>
    </div>
  );
};

export default AchievementCard;
