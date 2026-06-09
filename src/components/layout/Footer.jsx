import React from 'react';
import { portfolioData } from "../../data/portfolioData";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>{portfolioData.name}</h3>
          <p>{portfolioData.role}</p>
        </div>
        <div className="footer-links">
          <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href={portfolioData.leetcode} target="_blank" rel="noopener noreferrer" className="footer-link">LeetCode</a>
          <a href={`mailto:${portfolioData.email}`} className="footer-link">Email</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} {portfolioData.name}. All rights reserved.</p>
        <p className="footer-made-with">Built with React & Vite</p>
      </div>
    </footer>
  );
};

export default Footer;
