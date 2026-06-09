import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import Button from '../common/Button';

const HeroSection = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <p className="hero-greeting">Hi, my name is</p>
        <h1 className="hero-name">{portfolioData.name}</h1>
        <h2 className="hero-role">I'm a {portfolioData.role}.</h2>
        <p className="hero-description">
          I build scalable, secure, and efficient backend solutions. 
          Passionate about clean code, robust system architecture, and 
          bringing complex ideas to life.
        </p>
        <div className="hero-cta">
          <Button href="#projects" variant="primary">View My Work</Button>
          <Button href="#contact" variant="outline">Contact Me</Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
