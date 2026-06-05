import React, { useEffect, useRef } from 'react';

const Skills = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const chips = entry.target.querySelectorAll(".skill-chip");
          chips.forEach((chip, index) => {
            setTimeout(() => {
              chip.classList.add("reveal");
            }, index * 60); // 60ms stagger delay
          });
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll(".skills-category-card");
      cards.forEach(card => observer.observe(card));
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="skills" className="section-container" ref={containerRef}>
      <div className="section-header">
        <span className="section-tag">Abilities</span>
        <h2 className="section-title">Technical Expertise</h2>
        <div className="section-divider"></div>
      </div>

      <div className="skills-grid">
        
        {/* Skill Group 1: Languages */}
        <div className="skills-category-card glass-card hover-tilt" id="skills-lang">
          <div className="category-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          </div>
          <h3>Languages</h3>
          <div className="skills-chips">
            <span className="skill-chip">Java</span>
            <span className="skill-chip">Python</span>
            <span className="skill-chip">C</span>
            <span className="skill-chip">JavaScript</span>
          </div>
        </div>

        {/* Skill Group 2: AI / ML */}
        <div className="skills-category-card glass-card hover-tilt" id="skills-ai">
          <div className="category-icon green">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
          </div>
          <h3>AI / ML</h3>
          <div className="skills-chips">
            <span className="skill-chip">LLM Integration (Groq, Gemini, LLaMA)</span>
            <span className="skill-chip">NLP & Text Processing</span>
            <span className="skill-chip">Prompt Engineering</span>
            <span className="skill-chip">Supervised / Unsupervised Learning</span>
          </div>
        </div>

        {/* Skill Group 3: Backend & Databases */}
        <div className="skills-category-card glass-card hover-tilt" id="skills-back">
          <div className="category-icon purple">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
          </div>
          <h3>Backend & Databases</h3>
          <div className="skills-chips">
            <span className="skill-chip">FastAPI & Python Backend</span>
            <span className="skill-chip">Node.js & Express.js</span>
            <span className="skill-chip">MongoDB (Mongoose)</span>
            <span className="skill-chip">MySQL / Relational DBs</span>
          </div>
        </div>

        {/* Skill Group 4: Frontend & Tools */}
        <div className="skills-category-card glass-card hover-tilt" id="skills-front">
          <div className="category-icon cyan">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8v8a6 6 0 0 0 12 0V8z"></path><path d="M2 12h20"></path></svg>
          </div>
          <h3>Frontend & Tools</h3>
          <div className="skills-chips">
            <span className="skill-chip">React</span>
            <span className="skill-chip">HTML & CSS</span>
            <span className="skill-chip">GitHub (Version Control)</span>
            <span className="skill-chip">Vercel, Render & Railway</span>
          </div>
        </div>

      </div>

      {/* Certifications Sub-card */}
      <div className="certifications-wrapper glass-card hover-tilt" id="certs-container">
        <h3>Honors & Certifications</h3>
        <div className="certs-grid">
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-cyan"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Design & Analysis of Algorithms</strong>
              <span>NPTEL — IIT Madras</span>
            </div>
          </div>
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-green"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Java & Python Programming</strong>
              <span>Spoken Tutorial — IIT Bombay</span>
            </div>
          </div>
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-purple"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Google Cloud Computing Foundations</strong>
              <span>Google Cloud Skill Boost</span>
            </div>
          </div>
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-cyan"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Google AI-ML Virtual Internship</strong>
              <span>AICTE & Google for Developers</span>
            </div>
          </div>
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-green"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Career Development 2x: Communication/Teamwork</strong>
              <span>edX & FullbridgeX</span>
            </div>
          </div>
          <div className="cert-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-purple"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            <div>
              <strong>Problem Solving using C</strong>
              <span>BYTS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
