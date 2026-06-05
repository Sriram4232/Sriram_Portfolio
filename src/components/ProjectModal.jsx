import React, { useEffect, useRef } from 'react';

const PROJECT_DATA = {
  flashcoach: {
    title: "Flash Coach",
    subtitle: "AI-Powered Just-in-Time Coaching Platform",
    tag: "AI + Full-Stack",
    github: "https://github.com/Sriram4232/Just-In-Time_Flash-Coach",
    live: "https://just-in-time-flash-coach.vercel.app/",
    tech: ["Next.js", "React", "FastAPI", "Python", "MongoDB", "Groq API", "Llama 3.3", "Whisper Large V3", "gTTS", "PyOTP"],
    description: "Designed and developed an end-to-end, voice-interactive AI coaching platform providing real-time contextual feedback and automated mentor support pipelines. Built to bridge human mentoring with AI guidance.",
    bullets: [
      "Designed voice-based interaction pipelines using Groq Whisper Large V3 for speech-to-text transcription and Google Text-to-Speech (gTTS) for vocalized feedback.",
      "Leveraged Groq LLaMA 3.3 70B Versatile model to process dialogue and generate context-aware coaching insights with ultra-low latency.",
      "Built a secure multi-factor authentication pipeline featuring PyOTP secure OTP codes, QR-code based TOTP, and Google Authenticator integration.",
      "Architected a mentor escalation system that automatically fires automated email notifications to assigned human mentors if repetitive negative sentiment or critical warnings are detected in user feedback.",
      "Integrated FastAPI backend APIs with Next.js (React) front-end UI and persistent MongoDB databases for sessions, prompts, and metrics tracking.",
      "Implemented a real-time translation layer providing multi-language accessibility to accommodate global users."
    ]
  },
  lostnfound: {
    title: "LostNFound",
    subtitle: "Centralized Campus Item Recovery Platform",
    tag: "Full-Stack Web App",
    github: "https://github.com/A-Charan156/ReClaim",
    live: "https://a-charan156.github.io/ReClaim/",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
    description: "A centralized campus utility web application engineered to simplify reporting, tracking, verifying, and recovering lost items inside educational institutions.",
    bullets: [
      "Built a highly responsive and clean frontend user interface for item cataloging, search, tags-based filtering, and details workflows.",
      "Designed and implemented RESTful backend APIs with Node.js and Express.js, featuring modular routing for account authentication, item postings, and status claims.",
      "Designed and optimized MongoDB data models for users and items, facilitating secure, categorized queries.",
      "Developed custom JWT (JSON Web Token) authentication middleware to safeguard protected user operations and verify claim ownership.",
      "Implemented a secure client-side demo-mode fallback allowing offline/static showcases without database connectivity.",
      "Optimized assets and static structure for clean deployments on platforms like Vercel and GitHub Pages."
    ]
  },
  caremate: {
    title: "CareMate HealthBot",
    subtitle: "AI-Powered Healthcare Guidance Chatbot",
    tag: "AI / NLP / Python",
    github: "https://github.com/Sriram4232/CareMate-HealthBot-",
    live: "https://caremate-healthbot.streamlit.app/",
    tech: ["Python", "Streamlit", "Groq API", "Llama 3.3", "Natural Language Processing", "Sentiment Analysis", "JSON database"],
    description: "An AI-powered healthcare companion application providing real-time guidance, fitness suggestions, allergy screening, and medical report logging.",
    bullets: [
      "Developed chatbot orchestrations using Streamlit and Groq Llama 3.3 70B Versatile for symptom analysis, wellness recommendations, and diet planning.",
      "Built sentiment analysis and intent detection layers in Python to dynamically modify chatbot response tone and urgency based on user distress levels.",
      "Designed a secure file-based persistent JSON Knowledge Base to safely maintain user profile states, allergy logs, diet history, and chat logs.",
      "Implemented dynamic context injection into LLM prompt headers, feeding historical medical profiles (e.g. chronic allergies, past medication notes) to prevent AI from offering conflicting medical suggestions.",
      "Developed diagnostic report logging capabilities, enabling users to maintain records of medical consults.",
      "Designed a highly interactive, modular Streamlit dashboard with robust state management to handle multi-session tracking."
    ]
  }
};

const ProjectModal = ({ isOpen, projectId, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.close();
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const data = projectId ? PROJECT_DATA[projectId] : null;

  if (!data) return null;

  return (
    <dialog ref={dialogRef} onClick={handleBackdropClick} className="project-modal-dialog">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close-btn" aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div className="modal-body">
          <div className="modal-header-section">
            <span className="modal-badge">{data.tag}</span>
            <h3 className="modal-title text-gradient">{data.title}</h3>
            <span className="muted font-bold">{data.subtitle}</span>
          </div>

          <div className="modal-meta-links">
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="modal-link-btn hover-scale">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              Repository Code
            </a>
            <a href={data.live} target="_blank" rel="noopener noreferrer" className="modal-link-btn hover-scale">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              Active Deployment
            </a>
          </div>

          <div className="modal-tags">
            {data.tech.map((t, idx) => (
              <span key={idx}>{t}</span>
            ))}
          </div>

          <div className="modal-sub-section">
            <h4>Overview</h4>
            <p className="modal-desc">{data.description}</p>
          </div>

          <div className="modal-sub-section">
            <h4>Technical Highlights & Features</h4>
            <ul className="modal-bullets">
              {data.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectModal;
