import React from 'react';
import { Download, ExternalLink, FileText, MapPin, Navigation2, PenLine, CalendarDays } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { blogHome, insightCategories } from '../data/insightData';
import './PortfolioExtras.css';

const mapsUrl = 'https://maps.app.goo.gl/8RJpVg5QuPqVBEny8?g_st=aw';
const resumeUrl = '/Saranya_S_Professional_Resume.docx';

export function LocationSection() {
  return (
    <section id="location" className="extras-section location-section">
      <div className="container">
        <h2 className="section-title">Establish My Location</h2>
        <article className="location-card glass-panel">
          <div className="location-map-art" aria-hidden="true"><span className="map-ring map-ring-one"/><span className="map-ring map-ring-two"/><span className="map-grid"/><span className="map-pin"><MapPin size={31}/></span></div>
          <div className="location-copy"><span className="extras-eyebrow">PINNED LOCATION</span><h3>{portfolioData.education.location}</h3><p>Explore the supplied location in Google Maps.</p><a className="btn-primary" href={mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation2 size={17}/> View My Location <ExternalLink size={15}/></a></div>
        </article>
      </div>
    </section>
  );
}

export function ResumeSection() {
  return (
    <section id="resume" className="extras-section">
      <div className="container">
        <h2 className="section-title">My Professional Resume</h2>
        <p className="extras-subtitle">Discover my education, technical skills and development journey.</p>
        <article className="resume-card glass-panel">
          <div className="resume-preview" aria-label="Preview of the supplied resume"><div className="resume-page"><strong>SARANYA S</strong><span className="resume-subline">B.Sc. Computer Science Student</span><span className="resume-rule"/><span className="resume-section-label">PROFESSIONAL SUMMARY</span><p className="resume-snippet">Final-year Computer Science student interested in practical applications and software development.</p><span className="resume-section-label">EDUCATION</span><p className="resume-snippet">B.Sc. Computer Science<br/>Government Arts College, Kumbakonam</p><span className="resume-section-label">TECHNICAL SKILLS</span><p className="resume-snippet">Python · C++ · Java · SQL<br/>HTML · CSS · JavaScript</p><FileText className="resume-file-icon" size={21}/></div></div>
          <div className="resume-copy"><span className="extras-eyebrow">PERSONAL DOCUMENT</span><h3>Saranya_S_Professional_Resume</h3><p>The provided resume document is available to view or download.</p><div className="resume-actions"><a className="btn-primary" href={resumeUrl} download><Download size={17}/> Download Resume</a><a className="btn-secondary" href={resumeUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16}/> View Resume</a></div></div>
        </article>
      </div>
    </section>
  );
}

export function InsightsSection() {
  return (
    <section id="insights" className="extras-section">
      <div className="container">
        <h2 className="section-title">Tech Insights</h2>
        <p className="extras-subtitle">Sharing knowledge, exploring technology and learning something new every day.</p>
        <div className="insights-grid">
          {insightCategories.map((post, index) => (
            <article className="insight-card glass-panel" key={post.category} style={{ '--insight-index': index }}>
              <div className={`insight-art insight-art-${index + 1}`} aria-hidden="true"><PenLine size={26}/><span>FIELD NOTES / {String(index + 1).padStart(2, '0')}</span></div>
              <div className="insight-copy"><span className="insight-category">{post.category}</span><h3>{post.title}</h3><p>{post.description}</p><div className="insight-date"><CalendarDays size={15}/> Editable draft · no publication date</div><button className="insight-read" type="button" disabled aria-label={`${post.title}, editable placeholder; no article published`}>Article coming soon</button></div>
            </article>
          ))}
        </div>
        <div className="blog-connect">{blogHome ? <a className="btn-secondary" href={blogHome} target="_blank" rel="noopener noreferrer">Visit my blog <ExternalLink size={16}/></a> : <a className="btn-secondary" href={`mailto:${portfolioData.personalInfo.email}?subject=${encodeURIComponent('Connect my blog to the portfolio')}`}>Connect a future blog <ExternalLink size={16}/></a>}</div>
      </div>
    </section>
  );
}

export default function PortfolioExtras() { return <><LocationSection/><ResumeSection/><InsightsSection/></>; }
