import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  const handleChange = (e) => {
    const { id, value } = e.target;
    // Map html 'id' (form-name) to key (name)
    const key = id.replace('form-', '');
    setFormData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus(null);

    // Mock API latency
    setTimeout(() => {
      setIsSending(false);
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      // Clear status after 5s
      setTimeout(() => {
        setStatus(null);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-container">
      <div className="section-header">
        <span className="section-tag">Communication</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-divider"></div>
      </div>

      <div className="contact-grid">
        
        {/* Contact details */}
        <div className="contact-info-panel glass-card hover-tilt" id="contact-info-card">
          <h3>Contact Details</h3>
          <p className="muted">Feel free to reach out to me for internship opportunities, project collaborations, or technical discussions.</p>
          
          <div className="info-list">
            <div className="info-item">
              <div className="info-icon cyan">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="info-content">
                <span>Email</span>
                <a href="mailto:srirammeka13@gmail.com">srirammeka13@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon green">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="info-content">
                <span>Phone</span>
                <a href="tel:+918500212213">+91 8500212213</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon purple">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="info-content">
                <span>Location</span>
                <span>Vijayawada, Andhra Pradesh, India</span>
              </div>
            </div>
          </div>
          
          <div className="social-footer">
            <a href="https://github.com/Sriram4232" target="_blank" rel="noopener noreferrer" className="social-btn hover-scale" aria-label="GitHub"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> GitHub</a>
            <a href="https://www.linkedin.com/in/meka-sriram/" target="_blank" rel="noopener noreferrer" className="social-btn hover-scale" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> LinkedIn</a>
          </div>
        </div>

        {/* Contact form */}
        <div className="contact-form-panel glass-card hover-tilt" id="contact-form-card">
          <form id="portfolio-contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="form-name">Name</label>
                <input 
                  type="text" 
                  id="form-name" 
                  placeholder="John Doe" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-email">Email</label>
                <input 
                  type="email" 
                  id="form-email" 
                  placeholder="john@example.com" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>
            
            <div class="form-group">
              <label htmlFor="form-subject">Subject</label>
              <input 
                type="text" 
                id="form-subject" 
                placeholder="Collaboration / Job Offer" 
                value={formData.subject} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div class="form-group">
              <label htmlFor="form-message">Message</label>
              <textarea 
                id="form-message" 
                rows="5" 
                placeholder="Hi Sriram, I saw your portfolio and..." 
                value={formData.message} 
                onChange={handleChange} 
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-block hover-scale" id="submit-form-btn" disabled={isSending}>
              <span>{isSending ? 'Transmitting message...' : 'Send Message'}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
            
            {status === 'success' && (
              <div id="form-status-message" className="form-status success">
                Secure connection established. Message transmitted successfully!
              </div>
            )}
            {status === 'error' && (
              <div id="form-status-message" className="form-status error">
                Transmission failure. Please try again.
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
