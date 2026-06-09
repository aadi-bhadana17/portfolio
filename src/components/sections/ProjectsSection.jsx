import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from '../common/ProjectCard';

const ProjectsSection = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading title="Projects" subtitle="Some things I've built" />
        
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
