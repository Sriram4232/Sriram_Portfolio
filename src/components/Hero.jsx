import React, { useEffect, useState } from 'react';

const typeWords = ["AI & Full-Stack Engineer", "Competitive Programmer", "Problem Solver"];

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(100);

  useEffect(() => {
    const currentWord = typeWords[wordIdx];

    const timer = setTimeout(() => {
      if (isDeleting) {
        setTypedText(currentWord.substring(0, charIdx - 1));
        setCharIdx(prev => prev - 1);
        setTypeSpeed(50);
      } else {
        setTypedText(currentWord.substring(0, charIdx + 1));
        setCharIdx(prev => prev + 1);
        setTypeSpeed(100);
      }
    }, typeSpeed);

    if (!isDeleting && charIdx === currentWord.length) {
      setIsDeleting(true);
      setTypeSpeed(2000); // Pause on typed word
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setWordIdx(prev => (prev + 1) % typeWords.length);
      setTypeSpeed(500); // Pause before typing next word
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, wordIdx, typeSpeed]);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-badge animate-fade-in" id="hero-status-badge">
          <span className="pulse-dot"></span>
          <span>Open to Software Engineering Internships</span>
        </div>
        
        <h1 className="hero-title animate-slide-up" id="hero-title">
          Hi, I am <span className="text-gradient font-bold">Meka Sriram</span>
        </h1>
        
        <h2 className="hero-subtitle animate-slide-up-delay-1" id="hero-subtitle">
          I'm a <span id="typewriter" className="typewriter-text text-gradient-alt">{typedText}</span>
          <span className="typed-cursor">|</span>
        </h2>
        
        <p className="hero-desc animate-slide-up-delay-2" id="hero-description">
          B.Tech CSE (AI & ML) student at PVPSIT. I engineer scalable backend systems, develop responsive user interfaces, and build context-aware AI integrations that solve real-world problems.
        </p>

        <div className="hero-stats animate-slide-up-delay-2">
          <div className="hero-stat-item">
            <span className="stat-number">1831</span>
            <span className="stat-label">LeetCode Rating</span>
          </div>
          <div className="hero-stat-item">
            <span className="stat-number">700+</span>
            <span className="stat-label">DSA Solved</span>
          </div>
          <div className="hero-stat-item">
            <span className="stat-number">8.49</span>
            <span className="stat-label">B.Tech CGPA</span>
          </div>
        </div>

        <div className="hero-actions animate-slide-up-delay-3">
          <a href="#projects" className="btn btn-primary btn-lg hover-scale" id="hero-projects-btn">View Projects</a>
          <a href="#contact" className="btn btn-secondary btn-lg hover-scale" id="hero-contact-btn">Let's Connect</a>
        </div>

        <div className="hero-socials animate-slide-up-delay-3">
          <a href="https://github.com/Sriram4232" target="_blank" rel="noopener noreferrer" className="social-icon-btn hover-tilt" aria-label="GitHub" id="hero-github-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="https://www.linkedin.com/in/meka-sriram/" target="_blank" rel="noopener noreferrer" className="social-icon-btn hover-tilt" aria-label="LinkedIn" id="hero-linkedin-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="https://leetcode.com/u/Meka%20Sriram/" target="_blank" rel="noopener noreferrer" className="social-icon-btn hover-tilt" aria-label="LeetCode" id="hero-leetcode-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8v8a6 6 0 0 0 12 0V8z"></path><path d="M12 2v6"></path><path d="M12 16v6"></path><path d="M22 12h-6"></path><path d="M8 12H2"></path></svg>
          </a>
          <a href="mailto:srirammeka13@gmail.com" className="social-icon-btn hover-tilt" aria-label="Email" id="hero-email-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </a>
        </div>
      </div>
      
      <div class="hero-visual animate-fade-in-delay">
        <div class="avatar-wrapper hover-tilt" id="avatar-container">
          <div class="avatar-glow"></div>
          <img src="assets/me.jpeg" alt="Meka Sriram Portrait" class="avatar-img" id="hero-avatar" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
