import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import AchievementCard from '../common/AchievementCard';

const AchievementsSection = () => {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <SectionHeading title="Achievements" subtitle="Milestones and recognitions" />
        
        <div className="achievements-grid">
          {portfolioData.achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
