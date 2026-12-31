import React, { useEffect, useState } from 'react';
import { FaCube } from 'react-icons/fa';
import './HeroSection.css';
import profileImage from '../assets/IMG_2843.PNG';
import { open3DPortfolio } from '../config/portfolioLinks';

const ROLES = [
  'Full Stack Developer',
  'AI/ML Enthusiast',
  'Computer Vision Builder',
  'Problem Solver',
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setCharIndex(ROLES[0].length);
      return undefined;
    }

    const currentRole = ROLES[roleIndex];
    let timeoutId;

    if (!isDeleting && charIndex < currentRole.length) {
      timeoutId = setTimeout(() => setCharIndex((prev) => prev + 1), 70);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = setTimeout(() => setCharIndex((prev) => prev - 1), 38);
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 280);
    }

    return () => clearTimeout(timeoutId);
  }, [charIndex, isDeleting, roleIndex]);

  const typedText = ROLES[roleIndex].slice(0, charIndex);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h4 className="hero-greeting">Hello, I'm</h4>
          <h1 className="hero-name">Vel Raj</h1>
          <h2 className="hero-title" aria-label="Full Stack Developer | AI/ML Enthusiast">
            <span className="typing-text">{typedText}</span>
            <span className="typing-cursor" aria-hidden="true"></span>
          </h2>
          <p className="hero-description">
            I build responsive web applications, intelligent AI-powered features, and modern user experiences using React, Python, Node.js, and cloud-ready tools.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            <button
              type="button"
              className="btn btn-3d"
              onClick={open3DPortfolio}
            >
              <FaCube />
              <span>3D Experience</span>
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-circle">
            <div className="profile-border"></div>
            <div className="profile-glow"></div>
            <div className="profile-image-container">
              <img
                src={profileImage}
                alt="Vel Raj"
                className="profile-image"
              />
            </div>
            {/* Decorative dots */}
            <div className="decorative-dot"></div>
            <div className="decorative-dot"></div>
            <div className="decorative-dot"></div>
            <div className="decorative-dot"></div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span className="scroll-text">Scroll Down</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default HeroSection;
