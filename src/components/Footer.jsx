// src/components/Footer.jsx
import React, { useEffect, useState } from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Information Collected',
        body: 'When you submit the contact form on this portfolio, the details you voluntarily provide—such as your name, email address, subject, and message—are transmitted securely via Formspree solely to respond to your inquiry.',
      },
      {
        heading: '2. How Your Data Is Used',
        body: 'Submitted contact information is used only for direct communication regarding project inquiries, collaboration, or recruitment. Your information is never sold, rented, or shared with third-party marketers.',
      },
      {
        heading: '3. External Links & Third-Party Services',
        body: 'This portfolio links to external sites including GitHub, LinkedIn, Instagram, and live project demos. Those third-party platforms operate under their own privacy policies.',
      },
      {
        heading: '4. Contact & Data Removal',
        body: 'You may request deletion of any correspondence or contact details at any time by emailing velr012006@gmail.com.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Portfolio Purpose',
        body: 'This website showcases the academic background, software projects, technical skills, certifications, and contact details of Vel Raj for informational and professional purposes.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'Unless otherwise noted (such as open-source repositories governed by their respective licenses on GitHub), all original copy, visual design, resume documents, and showcase materials remain the property of Vel Raj.',
      },
      {
        heading: '3. Live Demos & Availability',
        body: 'Project demonstrations and external links are provided on an "as-is" basis. External hosting platforms may experience occasional downtime or cold starts.',
      },
      {
        heading: '4. Acceptable Use',
        body: 'Please use the contact form and listed contact channels responsibly and refrain from automated spam, scraping, or unauthorized interference with the site.',
      },
    ],
  },
};

const Footer = () => {
  const [activeLegal, setActiveLegal] = useState(null);

  useEffect(() => {
    if (!activeLegal) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveLegal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLegal]);

  const legalDoc = activeLegal ? LEGAL_CONTENT[activeLegal] : null;
 

const socialLinks = [
  { name: "GitHub", icon: <FaGithub />, url: "https://github.com/velaug24it-bit" },
  { name: "LinkedIn", icon: <FaLinkedin />, url: "https://www.linkedin.com/in/velraja018/" },
  { name: "Twitter", icon: <FaTwitter />, url: "https://twitter.com" },
  { name: "Instagram", icon: <FaInstagram />, url: "https://www.instagram.com/vel_raj_04/" },
  { name: "Email", icon: <MdEmail />, url: "mailto:velr012006@gmail.com" }
];
  const quickLinks = [
    { name: 'Home', url: '#hero' },
    { name: 'About', url: '#about' },
    { name: 'Projects', url: '#projects' },
    { name: 'Certificates', url: '#certificates' }
  ];

  const contactInfo = [
    { icon: '📍', text: 'Tamilnadu , India' },
    { icon: '📞', text: '9840994649' },
    { icon: '✉️', text: 'velr012006@gmail.com' }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-column about-column">
            <div className="footer-logo">
              <span className="logo-icon">VR</span>
              <div className="logo-text">
                <h3>Vel Raj</h3>
                <p>Full Stack Developer</p>
              </div>
            </div>
            <p className="footer-description">
              Passionate about creating beautiful, functional, and user-friendly 
              digital experiences. Let's build something amazing together!
            </p>
          <div className="social-icons">
  {socialLinks.map((link, index) => (
    <a key={index} href={link.url} target="_blank" rel="noopener noreferrer">
      <span className="icon">{link.icon}</span>
    </a>
  ))}
</div>

          </div>

          <div className="footer-column links-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.url}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column contact-column">
            <h4 className="footer-title">Get In Touch</h4>
            <div className="contact-info">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <span className="contact-icon">{info.icon}</span>
                  <span className="contact-text">{info.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-column newsletter-column">
            <h4 className="footer-title">Newsletter</h4>
            <p className="newsletter-text">
              Subscribe to my newsletter for updates on new projects and articles.
            </p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © {new Date().getFullYear()} Vel Raj. All rights reserved.
          </div>
          <div className="footer-legal">
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => setActiveLegal('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => setActiveLegal('terms')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          className="legal-modal-backdrop"
          role="presentation"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="legal-modal-header">
              <div>
                <h3 id="legal-modal-title">{legalDoc.title}</h3>
                <p className="legal-modal-updated">{legalDoc.updated}</p>
              </div>
              <button
                type="button"
                className="legal-modal-close"
                aria-label="Close modal"
                onClick={() => setActiveLegal(null)}
              >
                ✕
              </button>
            </div>
            <div className="legal-modal-body">
              {legalDoc.sections.map((section) => (
                <div key={section.heading} className="legal-modal-section">
                  <h4>{section.heading}</h4>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;