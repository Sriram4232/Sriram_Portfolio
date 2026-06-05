import React from 'react';

const Projects = ({ onSelectProject }) => {
  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <span className="section-tag">My Work</span>
        <h2 className="section-title">Featured Projects</h2>
        <div className="section-divider"></div>
        <p className="section-desc">Click on a project to view detailed features, tech stacks, and system architectures.</p>
      </div>

      <div className="projects-grid">
        
        {/* Project 1: Flash Coach */}
        <div 
          className="project-card glass-card hover-tilt" 
          onClick={() => onSelectProject("flashcoach")} 
          id="proj-flashcoach"
        >
          <div className="project-card-image">
            <div className="project-card-glow cyan-glow"></div>
            <div className="project-title-overlay">
              <span className="project-badge">AI + Full-Stack</span>
              <h3>Flash Coach</h3>
            </div>
          </div>
          <div className="project-card-body">
            <p className="project-short-desc">
              Real-time AI-powered coaching platform offering voice interaction, contextual feedback, and mentor escalation.
            </p>
            <div className="project-tags">
              <span>Next.js</span>
              <span>FastAPI</span>
              <span>MongoDB</span>
              <span>Groq API</span>
              <span>Llama 3.3</span>
            </div>
            <div className="project-card-actions">
              <button 
                className="btn btn-text btn-modal-trigger" 
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject("flashcoach");
                }}
              >
                View Case Study &rarr;
              </button>
              <div className="action-links" onClick={(e) => e.stopPropagation()}>
                <a href="https://github.com/Sriram4232/Just-In-Time_Flash-Coach" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://just-in-time-flash-coach.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="Live Demo">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Project 2: LostNFound */}
        <div 
          className="project-card glass-card hover-tilt" 
          onClick={() => onSelectProject("lostnfound")} 
          id="proj-lostnfound"
        >
          <div className="project-card-image">
            <div className="project-card-glow green-glow"></div>
            <div className="project-title-overlay">
              <span className="project-badge">Full-Stack</span>
              <h3>LostNFound</h3>
            </div>
          </div>
          <div className="project-card-body">
            <p className="project-short-desc">
              Campus centralized lost-and-found recovery platform featuring JWT-secured APIs and categorization.
            </p>
            <div className="project-tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>JavaScript</span>
              <span>JWT</span>
            </div>
            <div className="project-card-actions">
              <button 
                className="btn btn-text btn-modal-trigger" 
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject("lostnfound");
                }}
              >
                View Case Study &rarr;
              </button>
              <div className="action-links" onClick={(e) => e.stopPropagation()}>
                <a href="https://github.com/A-Charan156/ReClaim" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://a-charan156.github.io/ReClaim/" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="Live Demo">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Project 3: CareMate HealthBot */}
        <div 
          className="project-card glass-card hover-tilt" 
          onClick={() => onSelectProject("caremate")} 
          id="proj-caremate"
        >
          <div className="project-card-image">
            <div className="project-card-glow purple-glow"></div>
            <div className="project-title-overlay">
              <span className="project-badge">AI / ML</span>
              <h3>CareMate HealthBot</h3>
            </div>
          </div>
          <div className="project-card-body">
            <p className="project-short-desc">
              AI healthcare bot specializing in intent detection, symptom analysis, diet tracking, and medical logs.
            </p>
            <div className="project-tags">
              <span>Python</span>
              <span>Streamlit</span>
              <span>Groq API</span>
              <span>NLP</span>
              <span>JSON DB</span>
            </div>
            <div className="project-card-actions">
              <button 
                className="btn btn-text btn-modal-trigger" 
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject("caremate");
                }}
              >
                View Case Study &rarr;
              </button>
              <div className="action-links" onClick={(e) => e.stopPropagation()}>
                <a href="https://github.com/Sriram4232/CareMate-HealthBot-" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://caremate-healthbot.streamlit.app/" target="_blank" rel="noopener noreferrer" className="project-icon-link hover-scale" aria-label="Live Demo">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
