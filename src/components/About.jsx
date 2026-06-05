import React from 'react';

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="section-header">
        <span className="section-tag">Overview</span>
        <h2 className="section-title">About Me</h2>
        <div className="section-divider"></div>
      </div>

      <div className="about-grid">
        <div className="about-info glass-card hover-tilt" id="about-card-info">
          <h3>Professional Profile</h3>
          <p>
            I am a third-year Computer Science & Engineering undergraduate student specializing in <strong>Artificial Intelligence and Machine Learning</strong>. My academic journey is coupled with a deep interest in software systems and backend architectures.
          </p>
          <p>
            With solid fundamentals in <strong>Data Structures, Algorithms, and Object-Oriented Programming (Java)</strong>, I build applications that combine modern frontend frameworks, highly-responsive backend microservices, and state-of-the-art LLMs (like LLaMA and Gemini).
          </p>
          <p>
            I'm a competitive programmer with a <strong>LeetCode rating of 1831 (solved 700+ problems)</strong>, which drives my analytical approach to solving architectural bottle-necks and building fast algorithms.
          </p>
        </div>

        <div className="about-education-coding">
          <div className="education-card glass-card hover-tilt" id="edu-btech">
            <div className="card-icon-header">
              <div className="card-icon cyan">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>
              </div>
              <div className="card-title-group">
                <h4>B.Tech in CSE (AI & ML)</h4>
                <span className="card-subtitle">2023 – Present • CGPA: 8.49/10</span>
              </div>
            </div>
            <p className="card-text">
              Prasad V. Potluri Siddhartha Institute of Technology. Learning Core CS concepts: DBMS, Operating Systems, Computer Networks, and advanced AI/ML algorithms.
            </p>
          </div>

          <div className="education-card glass-card hover-tilt" id="edu-college">
            <div className="card-icon-header">
              <div className="card-icon green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
              </div>
              <div className="card-title-group">
                <h4>Intermediate (MPC)</h4>
                <span className="card-subtitle">2021 – 2023 • Score: 85.4%</span>
              </div>
            </div>
            <p className="card-text">
              Narayana Junior College. Strong grounding in Mathematics, Physics, and Chemistry.
            </p>
          </div>

          <div className="education-card glass-card hover-tilt" id="edu-school">
            <div className="card-icon-header">
              <div className="card-icon purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              </div>
              <div className="card-title-group">
                <h4>SSC (10th Standard)</h4>
                <span className="card-subtitle">2020 – 2021 • Score: 77.7%</span>
              </div>
            </div>
            <p className="card-text">
              Nirmala High School. Completed secondary school education.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
