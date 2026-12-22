import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code2, FileCode2, Paintbrush, Terminal, Database } from 'lucide-react';
import './SkillsGalaxy.css';

const getIcon = (iconName) => {
  switch (iconName.toLowerCase()) {
    case 'python': return <Code2 size={24} />;
    case 'cpp': return <Code2 size={24} />;
    case 'java': return <Code2 size={24} />;
    case 'html': return <FileCode2 size={24} />;
    case 'css': return <Paintbrush size={24} />;
    case 'javascript': return <Terminal size={24} />;
    case 'sql': return <Database size={24} />;
    default: return <Code2 size={24} />;
  }
};

const SkillsGalaxy = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">My Tech Galaxy</h2>
        
        {/* Desktop Orbital View */}
        <div className="galaxy-container desktop-only">
          <div className="galaxy-core">
            <span>CODE</span><span>CORE</span>
          </div>
          
          {skills.map((skill, index) => (
            <div key={skill.name} className={`skill-orbit orbit-${index + 1}`}>
              <div className="skill-node-container">
                <button type="button" className="skill-node" aria-label={`${skill.name}: ${skill.description}`}>
                  {getIcon(skill.icon)}
                </button>
                <div className="skill-tooltip glass-panel">
                  <h4>{skill.name}</h4>
                  <p>{skill.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Grid View */}
        <div className="skills-grid mobile-only">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-card glass-panel">
              <div className="skill-card-icon">
                {getIcon(skill.icon)}
              </div>
              <div className="skill-card-content">
                <h4>{skill.name}</h4>
                <p>{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default SkillsGalaxy;
