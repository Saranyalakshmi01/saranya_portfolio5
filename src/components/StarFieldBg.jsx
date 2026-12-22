import React from 'react';
import './StarFieldBg.css';

const StarFieldBg = () => {
  return (
    <div className="starfield-container" aria-hidden="true">
      <div className="stars-small"></div>
      <div className="stars-medium"></div>
      <div className="stars-large"></div>
      <div className="shooting-stars"></div>
    </div>
  );
};

export default StarFieldBg;
