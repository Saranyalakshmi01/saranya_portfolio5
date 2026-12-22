import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award } from 'lucide-react';
import './Education.css';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Academic Orbit</h2>
        
        <div className="timeline-container">
          <div className="timeline-item glass-panel">
            <div className="timeline-icon">
              <GraduationCap size={24} />
            </div>
            <div className="timeline-content">
              <h3>{education.degree}</h3>
              <p className="college-name">{education.college}</p>
              <span className="duration">{education.duration}</span>
            </div>
          </div>
        </div>

        <div className="certifications-section">
          <h2 className="section-title">Knowledge Constellation</h2>
          
          <div className="cert-placeholder glass-panel">
            <Award size={40} className="cert-icon" />
            <p>Certifications and learning milestones will be added soon.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
