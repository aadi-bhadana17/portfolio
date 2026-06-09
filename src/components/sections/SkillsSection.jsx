import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

const SkillsSection = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading title="Technical Skills" subtitle="Technologies I work with" />
        
        <div className="skills-grid">
          {portfolioData.skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
