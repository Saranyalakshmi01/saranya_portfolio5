import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Download, Rocket } from 'lucide-react';
import GithubIcon from './GithubIcon';
import './Hero.css';

const Hero = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            TURNING <span className="cosmic-text living-word">IDEAS</span> INTO <span className="cosmic-text living-word delay-1">CODE.</span>
          </h1>
          <h2 className="hero-subtitle">
            Exploring <span className="subtle-gradient">technology</span>. Building <span className="subtle-gradient">solutions</span>. Creating <span className="subtle-gradient">what comes next</span>.
          </h2>
          
          <div className="hero-identity">
            <h3 className="hero-name holographic-text">{personalInfo.name.toUpperCase()}</h3>
            <p className="hero-roles">Computer Science &bull; Software Development &bull; Web Technologies</p>
          </div>
          
          <p className="hero-description">{personalInfo.description} Exploring the universe of code, one project at a time.</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              <Rocket size={18} className="btn-icon" />
              Explore My Projects
            </a>
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary"
            >
              <GithubIcon size={18} className="btn-icon" />
              GitHub Profile
            </a>
            <a href="/Saranya_S_Professional_Resume.docx" download className="btn-secondary resume-button">
              <Download size={18} className="btn-icon" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="portrait-frame">
            <img src="/images/dream-code-create.png" alt="Illustration of Saranya coding in a futuristic workspace" className="hero-portrait" fetchPriority="high" />
            <div className="portrait-caption"><span className="caption-dot" /> EXPLORING THE UNIVERSE OF CODE</div>
            <div className="portrait-orbit orbit-top" aria-hidden="true" />
            <div className="portrait-orbit orbit-side" aria-hidden="true" />
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
