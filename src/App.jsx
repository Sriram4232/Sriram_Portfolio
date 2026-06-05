import React, { useEffect, useState, useRef } from 'react';
import ThreeBackground from './components/ThreeBackground';
import ProjectModal from './components/ProjectModal';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  // Custom cursor logic and scroll listener
  useEffect(() => {
    let cursorX = 0;
    let cursorY = 0;
    let outlineX = 0;
    let outlineY = 0;

    const handleMouseMove = (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${cursorX}px`;
        dotRef.current.style.top = `${cursorY}px`;
      }
    };

    let animationId;
    const updateOutline = () => {
      outlineX += (cursorX - outlineX) * 0.16;
      outlineY += (cursorY - outlineY) * 0.16;
      if (outlineRef.current) {
        outlineRef.current.style.left = `${outlineX}px`;
        outlineRef.current.style.top = `${outlineY}px`;
      }
      animationId = requestAnimationFrame(updateOutline);
    };

    window.addEventListener("mousemove", handleMouseMove);
    updateOutline();

    // Scroll header scrolled styling trigger
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    // Apply cursor scaling hover classes
    const hoverSelectors = "a, button, .project-card, .btn-modal-trigger, .social-icon-btn, .education-card, input, textarea";
    const updateHoverListeners = () => {
      const items = document.querySelectorAll(hoverSelectors);
      items.forEach(item => {
        item.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
        item.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
      });
    };

    // Delay slightly to ensure cards and components are mounted
    const hoverTimeout = setTimeout(updateHoverListeners, 600);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(hoverTimeout);
      document.body.classList.remove("cursor-hover");
    };
  }, []);

  // 3D Card Tilts
  useEffect(() => {
    // Only apply tilt on screens wider than 1024px to ensure performance
    if (window.innerWidth < 1024) return;

    const tiltTimeout = setTimeout(() => {
      const cards = document.querySelectorAll(".hover-tilt");
      cards.forEach(card => {
        const handleMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const px = x / rect.width - 0.5;
          const py = y / rect.height - 0.5;
          const tiltX = -py * 10;
          const tiltY = px * 10;
          card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.015)`;
        };

        const handleLeave = () => {
          card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
        };

        card.addEventListener("mousemove", handleMove);
        card.addEventListener("mouseleave", handleLeave);
        card.style.transition = "transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.4s ease, box-shadow 0.4s ease";
      });
    }, 600);

    return () => clearTimeout(tiltTimeout);
  }, []);

  const openProjectModal = (projectId) => {
    setSelectedProjectId(projectId);
    setIsModalOpen(true);
  };

  const closeProjectModal = () => {
    setIsModalOpen(false);
    setSelectedProjectId(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  return (
    <>
      {/* Custom Cursor */}
      <div ref={dotRef} id="cursor-dot"></div>
      <div ref={outlineRef} id="cursor-outline"></div>

      {/* 3D Background */}
      <ThreeBackground />

      {/* Header / Navigation */}
      <header id="main-header" className={scrolled ? 'scrolled' : ''}>
        <nav className="nav-container">
          <a href="#hero" className="nav-logo" id="logo-link">
            <span className="logo-bracket">&lt;</span>Sriram<span className="logo-bracket">/&gt;</span>
          </a>
          
          <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="nav-menu">
            <a href="#about" className="nav-link" id="nav-about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#projects" className="nav-link" id="nav-projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#skills" className="nav-link" id="nav-skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
            <a href="#contact" className="nav-link" id="nav-contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>

          <div className="nav-actions">
            <a href="assets/Meka_Sriram_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-nav hover-scale" id="resume-nav-btn">
              <span>Resume</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </a>
            <button className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`} id="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle Menu">
              <span className="bar"></span>
              <span class="bar"></span>
              <span class="bar"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Sections */}
      <main className="content-wrapper">
        <Hero />
        <About />
        <Projects onSelectProject={openProjectModal} />
        <Skills />
        <Contact />

        {/* Footer */}
        <footer id="main-footer">
          <div className="footer-container">
            <p>&copy; {new Date().getFullYear()} Meka Sriram. All rights reserved.</p>
            <p className="muted small">Engineered with React.js, Three.js, and Vanilla CSS.</p>
          </div>
        </footer>
      </main>

      {/* Case Study Modals */}
      <ProjectModal 
        isOpen={isModalOpen} 
        projectId={selectedProjectId} 
        onClose={closeProjectModal} 
      />
    </>
  );
}

export default App;
