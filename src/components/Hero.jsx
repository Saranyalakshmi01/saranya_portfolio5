import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Rocket } from 'lucide-react';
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
          
          <p className="hero-description">Every idea starts somewhere. This is where mine becomes code.</p>
          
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
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="cosmic-system">
            <div className="central-planet">
              <span className="planet-symbol">S</span>
              <div className="planet-glow"></div>
            </div>
            
            {/* Orbital Rings */}
            <div className="orbit orbit-1">
              <div className="node python-node">Py</div>
            </div>
            <div className="orbit orbit-2">
              <div className="node html-node">H5</div>
            </div>
            <div className="orbit orbit-3">
              <div className="node js-node">JS</div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
