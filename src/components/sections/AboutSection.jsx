import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

const AboutSection = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading title="About Me" subtitle="Get to know me better" />
        
        <div className="about-content">
          <div className="about-text">
            <p>{portfolioData.about}</p>
            <div className="education-box">
              <h3>Education</h3>
              <p className="degree">{portfolioData.education.degree}</p>
              <p className="institution">{portfolioData.education.institution}</p>
              <p className="location">{portfolioData.location}</p>
            </div>
          </div>
          
          <div className="about-image-container">
            {/* Placeholder for profile image */}
            <div className="about-image-placeholder">
              <span>{portfolioData.name.charAt(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
