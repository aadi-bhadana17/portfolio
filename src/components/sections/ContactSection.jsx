import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const ContactSection = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container text-center">
        <SectionHeading title="Get In Touch" subtitle="Let's build something together" />
        
        <div className="contact-content">
          <p className="contact-text">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-info">
            <p><strong>Location:</strong> {portfolioData.location}</p>
            <p><strong>Email:</strong> {portfolioData.email}</p>
          </div>
          
          <div className="contact-cta">
            <Button href={`mailto:${portfolioData.email}`} variant="primary">Say Hello</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
