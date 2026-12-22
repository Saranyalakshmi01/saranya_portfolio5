import React, { useEffect, useState } from 'react';
import { ExternalLink, X, Database, BookOpen, Orbit } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const projectIcons = { library: BookOpen, database: Database, orbit: Orbit };

function ProjectDetails({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="mission-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="mission-modal glass-panel" role="dialog" aria-modal="true" aria-labelledby="mission-modal-title">
        <button className="mission-modal-close" onClick={onClose} aria-label="Close project details"><X size={22} /></button>
        <p className="mission-type">MISSION FILE / {project.category}</p>
        <h3 id="mission-modal-title">{project.title}</h3>
        <h4>Overview</h4><p>{project.overview}</p>
        <h4>Objectives</h4><ul>{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
        <h4>Technologies</h4><div className="tech-tags">{project.technologies.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
        <h4>Key features</h4><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
        <h4>Learning outcomes</h4><p>{project.learning}</p>
        <a className="btn-primary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">View GitHub repository <ExternalLink size={16} /></a>
      </section>
    </div>
  );
}

const Projects = () => {
  const { projects } = portfolioData;
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Mission Logs</h2>
        <p className="projects-intro">Every project is another world explored.</p>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = projectIcons[project.icon] || Orbit;
            return (
              <article key={project.id} className="mission-card glass-panel" style={{ '--mission-index': index }}>
                <div className={`mission-art mission-art-${project.icon}`} aria-hidden="true"><div className="mission-art-orbit" /><Icon size={46} strokeWidth={1.3} /><span>MISSION {String(index + 1).padStart(2, '0')}</span></div>
                <div className="mission-header">
                  <div className="mission-status"><span className="status-dot" /> PROJECT ARCHIVE</div>
                  <h3>{project.title}</h3><span className="mission-type">{project.category}</span>
                </div>
                <div className="mission-body">
                  <p className="mission-desc">{project.description}</p>
                  <div className="mission-tech"><h4>TECHNOLOGY</h4><div className="tech-tags">{project.technologies.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}</div></div>
                </div>
                <div className="mission-footer">
                  <button type="button" className="btn-secondary" onClick={() => setActiveProject(project)}>View Details</button>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">View Project <ExternalLink size={16} /></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {activeProject && <ProjectDetails project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
};

export default Projects;
