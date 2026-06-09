import React from 'react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const ResumeSection = () => {
  return (
    <section id="resume" className="section resume-section">
      <div className="container text-center">
        <SectionHeading title="Resume" subtitle="Grab a copy of my CV" />
        
        <div className="resume-content">
          <p className="resume-text">
            Interested in my background? You can download my full resume to learn more about my experience, education, and technical skills.
          </p>
          <div className="resume-cta">
            {/* Using a placeholder link for the resume download */}
            <Button href={`${import.meta.env.BASE_URL}resume.pdf`} variant="primary">
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
