// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { FaCube } from 'react-icons/fa';
import './Navbar.css';
import resume from '../assets/Velraj_A_Resume_With_Photo.pdf';
import { open3DPortfolio } from '../config/portfolioLinks';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'skills', 'projects', 'certificates', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('hero');
    setIsMenuOpen(false);
  };

  // Handle resume download
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'Vel_Raj_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo - Left */}
        <div className="nav-logo" onClick={scrollToTop}>
          <div className="logo-icon">VR</div>
          <div className="logo-text">
            <span className="logo-name">Vel Raj</span>
            <span className="logo-tag">Portfolio</span>
          </div>
        </div>

        {/* Desktop Navigation - Centered */}
        <div className="nav-links">
          <button 
            className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}
            onClick={() => scrollToSection('hero')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={() => scrollToSection('about')}
          >
            About
          </button>
          <button 
            className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
            onClick={() => scrollToSection('skills')}
          >
            Skills
          </button>
          <button 
            className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={() => scrollToSection('projects')}
          >
            Projects
          </button>
          <button 
            className={`nav-link ${activeSection === 'certificates' ? 'active' : ''}`}
            onClick={() => scrollToSection('certificates')}
          >
            Certificates
          </button>
          <button 
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </button>
        </div>

        {/* Right Actions */}
        <div className="nav-right">
          <button
            type="button"
            className="nav-3d-btn"
            onClick={open3DPortfolio}
            title="Launch 3D Cinematic Portfolio"
          >
            <FaCube className="cube-icon" />
            <span>3D View</span>
          </button>

          <button 
            className="nav-resume-btn"
            onClick={handleResumeDownload}
            title="Download Resume (PDF)"
          >
            <svg className="download-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            Download Resume
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <button 
            className="mobile-close"
            onClick={() => setIsMenuOpen(false)}
          >
            ✕
          </button>
          
          <button 
            className={`mobile-link ${activeSection === 'hero' ? 'active' : ''}`}
            onClick={() => { scrollToSection('hero'); setIsMenuOpen(false); }}
          >
            Home
          </button>
          <button 
            className={`mobile-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={() => { scrollToSection('about'); setIsMenuOpen(false); }}
          >
            About
          </button>
          <button 
            className={`mobile-link ${activeSection === 'skills' ? 'active' : ''}`}
            onClick={() => { scrollToSection('skills'); setIsMenuOpen(false); }}
          >
            Skills
          </button>
          <button 
            className={`mobile-link ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={() => { scrollToSection('projects'); setIsMenuOpen(false); }}
          >
            Projects
          </button>
          <button 
            className={`mobile-link ${activeSection === 'certificates' ? 'active' : ''}`}
            onClick={() => { scrollToSection('certificates'); setIsMenuOpen(false); }}
          >
            Certificates
          </button>
          <button 
            className={`mobile-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={() => { scrollToSection('contact'); setIsMenuOpen(false); }}
          >
            Contact
          </button>
          
          <button
            type="button"
            className="mobile-3d-btn"
            onClick={() => { open3DPortfolio(); setIsMenuOpen(false); }}
            title="Launch 3D Cinematic Portfolio"
          >
            <FaCube className="cube-icon" />
            <span>3D Cinematic View</span>
          </button>

          <button 
            className="mobile-resume-btn"
            onClick={() => { handleResumeDownload(); setIsMenuOpen(false); }}
            title="Download Resume (PDF)"
          >
            <svg className="download-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            Download Resume
          </button>
          
          <div className="mobile-social">
            <button 
              className="social-icon-btn"
              onClick={() => window.open('https://github.com/velaug24it-bit', '_blank', 'noopener,noreferrer')}
              aria-label="GitHub"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </button>
            <button 
              className="social-icon-btn"
              onClick={() => window.open('https://linkedin.com', '_blank', 'noopener,noreferrer')}
              aria-label="LinkedIn"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;