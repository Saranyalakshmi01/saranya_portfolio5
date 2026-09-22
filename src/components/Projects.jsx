import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, CheckCircle } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Mission Logs</h2>
        <p className="projects-intro">Every project is another world explored.</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="mission-card glass-panel">
              <div className="mission-header">
                <div className="mission-status">
                  <span className="status-dot"></span>
                  STATUS: COMPLETED
                </div>
                <h3>{project.title.split(' \u2013 ')[0] || project.title}</h3>
                <span className="mission-type">TYPE: {project.category}</span>
              </div>
              
              <div className="mission-body">
                <p className="mission-desc">{project.description}</p>
                
                <div className="mission-tech">
                  <h4>TECHNOLOGY</h4>
                  <div className="tech-tags">
                    {project.technologies.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="mission-features">
                  <h4>KEY FEATURES</h4>
                  <ul>
                    {project.features.map(feature => (
                      <li key={feature.name}>
                        <CheckCircle size={16} className="feature-icon" />
                        <strong>{feature.name}:</strong> {feature.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mission-footer">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary launch-btn"
                >
                  Launch Mission <ExternalLink size={16} className="launch-icon" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="future-missions">
          <h3>More Worlds Coming Soon</h3>
          <p>More projects will be added as the journey continues.</p>
        </div>
        
      </div>
    </section>
  );
};

export default Projects;
