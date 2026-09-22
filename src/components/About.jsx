import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BookOpen, Target, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const { personalInfo, education } = portfolioData;

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About My Journey</h2>
        
        <div className="glass-panel about-panel">
          <div className="about-content">
            <p className="about-text">{personalInfo.aboutText}</p>
            
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">
                  <BookOpen size={24} />
                </div>
                <div className="info-details">
                  <h4>EDUCATION</h4>
                  <p>{education.degree}</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <Target size={24} />
                </div>
                <div className="info-details">
                  <h4>FOCUS</h4>
                  <p>{education.focus}</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <Heart size={24} />
                </div>
                <div className="info-details">
                  <h4>INTERESTS</h4>
                  <p>{education.interests}</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
