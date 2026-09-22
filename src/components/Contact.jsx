import React, { useState } from 'react';
import { Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Establish Connection</h2>
        <p className="contact-intro">Have an opportunity, project, or idea? Let's connect.</p>
        
        <div className="contact-console glass-panel">
          <form className="contact-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label htmlFor="name">NAME</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
                placeholder="Enter your designation..." 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">COMM LINK (EMAIL)</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
                placeholder="Enter your email coordinates..." 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">TRANSMISSION (MESSAGE)</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required 
                placeholder="Type your message here..."
              ></textarea>
            </div>
            
            <button type="submit" className="btn-primary submit-btn">
              {isSubmitted ? 'Transmission Sent' : 'Transmit Message 🚀'} 
              {!isSubmitted && <Send size={16} className="btn-icon-right" />}
            </button>
            
            {isSubmitted && (
              <p className="success-msg">Message successfully transmitted to orbit.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
