// src/components/CertificatesSection.jsx
import React, { useState, useRef, useEffect, useCallback } from 'react';
import './CertificatesSection.css';
import {
  FaNetworkWired,
  FaDatabase,
  FaPython,
  FaTrophy,
  FaAward,
  FaCode,
  FaCamera,
  FaMapMarkerAlt
} from "react-icons/fa";
import networkingCert from "../assets/certificates/networking.pdf";
import mongodbCert from "../assets/certificates/mongodb certificate - Copy.pdf";
import pythonCert from "../assets/certificates/The Joy of Computing using Python.pdf";
import aatralCert from "../assets/certificates/certificate aatral.pdf";
import kalamCert from "../assets/certificates/kalam certificate.jpeg";
import internshipCert from "../assets/certificates/WhatsApp Image 2026-07-02 at 10.23.42 AM.jpeg";
import ryhathonCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.42.47 PM.jpeg";
import ltTechgiumCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.43.15 PM.jpeg";
import megaExpoCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.43.46 PM.jpeg";
import freedomPhotoCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.45.11 PM.jpeg";
import hackxelerateCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.45.34 PM.jpeg";
import elyntraCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.46.00 PM.jpeg";
import eurekaNecCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.48.07 PM.jpeg";
import transportTechCert from "../assets/certificates/WhatsApp Image 2026-12-31 at 1.48.23 PM.jpeg";



const CertificatesSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const scrollContainerRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);
  const scrollSpeed = 1; // pixels per frame (adjust as needed)

  const certificates = [
    {
      id: 1,
      title: 'TRANSPORT TECH 4.0 – Smart Mobility Hackathon',
      award: '1st Prize',
      issuer: 'Dept. of Mechanical Engineering, FXEC',
      location: 'Vannarpettai, Tirunelveli',
      date: '2026',
      description: 'Secured First Prize in the Smart Mobility Solutions Hackathon ("Smart Ideas for a Sustainable Tomorrow").',
      link: transportTechCert,
      icon: <FaTrophy />,
      category: 'hackathon'
    },
    {
      id: 2,
      title: 'National Entrepreneurship Challenge (EUREKA! 2026)',
      award: '1st Place',
      issuer: 'E-Cell IIT Bombay & FXEC IIC/EDC',
      location: 'Tirunelveli',
      date: '2026',
      description: 'Awarded 1st Place Certificate of Appreciation in E-Cell IIT Bombay’s National Entrepreneurship Challenge (NEC) 2026.',
      link: eurekaNecCert,
      icon: <FaTrophy />,
      category: 'competition'
    },
    {
      id: 3,
      title: "ELYNTRA'26 – 11th National Technical Symposium",
      award: '1st Prize',
      issuer: 'Dept. of EEE, V V College of Engineering',
      location: 'Tisaiyanvilai',
      date: 'Oct 2026',
      description: 'Won First Prize in Project Parade for "SKIN SIGHT Real Time Application".',
      link: elyntraCert,
      icon: <FaTrophy />,
      category: 'competition'
    },
    {
      id: 4,
      title: "Mega Project Expo (Engineer's Day 2026)",
      award: '1st Position',
      issuer: 'Dept. of CSE, Francis Xavier Engineering College',
      location: 'Tirunelveli',
      date: '2026',
      description: 'Secured First Position in the Mega Project Expo organized on Engineer’s Day 2026.',
      link: megaExpoCert,
      icon: <FaTrophy />,
      category: 'competition'
    },
    {
      id: 5,
      title: 'Freedom Contest 2025 – Photography',
      award: '3rd Prize',
      issuer: 'Francis Xavier Engineering College',
      location: 'Vannarpettai, Tirunelveli',
      date: 'Aug 2025',
      description: 'Won III Prize in Photography during Independence Day Celebrations 2025.',
      link: freedomPhotoCert,
      icon: <FaCamera />,
      category: 'competition'
    },
    {
      id: 6,
      title: 'RYHATHON 2026 – 36 Hours Mega Hackathon',
      award: 'Participation',
      issuer: 'RYHA Technologies & Dept. of IT, FXEC',
      location: 'Tirunelveli',
      date: 'Oct 2026',
      description: 'Actively participated in the 36-hour mega hackathon building innovative solutions.',
      link: ryhathonCert,
      icon: <FaCode />,
      category: 'hackathon'
    },
    {
      id: 7,
      title: 'L&T TECHgium Internal Hackathon',
      award: 'Participation',
      issuer: 'Depts. of AI&DS & AIML, FXEC',
      location: 'Tirunelveli',
      date: 'Sep 2026',
      description: 'Certificate of Participation in the L&T TECHgium Internal Hackathon.',
      link: ltTechgiumCert,
      icon: <FaCode />,
      category: 'hackathon'
    },
    {
      id: 8,
      title: "HACKXELERATE'26 – National Level Hackathon",
      award: 'Appreciation',
      issuer: 'Dept. of CSBS, KPR Institute of Engg. & Tech.',
      location: 'Coimbatore',
      date: 'Apr 2026',
      description: 'Certificate of Appreciation for participating in the National Level Hackathon.',
      link: hackxelerateCert,
      icon: <FaAward />,
      category: 'hackathon'
    },
    {
      id: 9,
      title: 'PROJECT EXPO WINNER (AATRAL)',
      award: 'Winner',
      issuer: 'Francis Xavier Engineering College',
      location: 'Tirunelveli',
      date: '2024',
      description: 'Winner certificate for innovative project presentation at the FXEC Project Expo.',
      link: aatralCert,
      icon: <FaTrophy />,
      category: 'competition'
    },
    {
      id: 10,
      title: 'PROJECT EXPO (Kalam)',
      award: 'Participant',
      issuer: 'Government Engineering College',
      location: 'Tirunelveli',
      date: '2024',
      description: 'Presented technical project work at the Government Engineering College Project Expo.',
      link: kalamCert,
      icon: <FaAward />,
      category: 'competition'
    },
    {
      id: 11,
      title: 'Internship Completion (Full Stack)',
      award: 'Completed',
      issuer: 'HIG AI Automation LLP',
      location: 'Tamil Nadu',
      date: '2025',
      description: 'Completed Full Stack Development internship contributing to React.js and Tailwind CSS UI.',
      link: internshipCert,
      icon: <FaAward />,
      category: 'experience'
    },
    {
      id: 12,
      title: 'Networking Basics',
      award: 'Verified',
      issuer: 'CISCO',
      location: 'Online Credential',
      date: '2024',
      description: 'Validated foundational networking concepts, protocols, and connectivity architecture.',
      link: networkingCert,
      icon: <FaNetworkWired />,
      category: 'networking'
    },
    {
      id: 13,
      title: 'MongoDB Foundations',
      award: 'Verified',
      issuer: 'MongoDB',
      location: 'Online Credential',
      date: '2025',
      description: 'Validated NoSQL schema design, aggregation pipelines, and database operations.',
      link: mongodbCert,
      icon: <FaDatabase />,
      category: 'backend'
    },
    {
      id: 14,
      title: 'The Joy of Computing using Python',
      award: 'Verified',
      issuer: 'NPTEL',
      location: 'IIT Madras · Online',
      date: '2025',
      description: 'Completed NPTEL certification covering Python programming and problem-solving.',
      link: pythonCert,
      icon: <FaPython />,
      category: 'data'
    }
  ];


  const categories = [
    { id: 'all', name: 'All Certificates' },
    { id: 'hackathon', name: 'Hackathons' },
    { id: 'competition', name: 'Awards & Expos' },
    { id: 'experience', name: 'Experience' },
    { id: 'networking', name: 'Networking' },
    { id: 'backend', name: 'Backend' },
    { id: 'data', name: 'Python / Data' }
  ];


  const achievements = [
    { number: '7+', label: 'Projects Completed' },
    { number: '6+', label: 'Hackathon & Expo Awards' },
    { number: '9.3', label: 'Current CGPA / 10' },
    { number: '14', label: 'Certificates' }
  ];

  // Filter certificates based on active filter
  const filteredCertificates = activeFilter === 'all'
    ? certificates
    : certificates.filter(cert => cert.category === activeFilter);

  // ✅ FIXED: Wrap auto-scroll functions in useCallback
  const startAutoScroll = useCallback(() => {
    if (!scrollContainerRef.current || !isAutoScrolling || isHovering) return;

    autoScrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const maxScroll = container.scrollWidth - container.clientWidth;

        if (container.scrollLeft >= maxScroll) {
          // Reset to start when reaching the end
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollSpeed, behavior: 'auto' });
        }
      }
    }, 16); // ~60fps
  }, [isAutoScrolling, isHovering, scrollSpeed]); // ✅ Include dependencies

  const stopAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
      autoScrollIntervalRef.current = null;
    }
  }, []); // ✅ No dependencies needed

  // Toggle auto-scroll on click
  const toggleAutoScroll = useCallback(() => {
    setIsAutoScrolling(prev => !prev);
  }, []); // ✅ No dependencies needed

  // Manual scroll functions
  const scrollLeft = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  }, []); // ✅ No dependencies needed

  const scrollRight = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  }, []); // ✅ No dependencies needed

  // Reset scroll position when filter changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFilter]);

  // ✅ FIXED: Handle auto-scrolling based on state
  useEffect(() => {
    if (isAutoScrolling && !isHovering) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }

    return () => {
      stopAutoScroll();
    };
  }, [isAutoScrolling, isHovering, startAutoScroll, stopAutoScroll]); // ✅ Include all dependencies

  // Update scroll progress indicator
  useEffect(() => {
    const handleScroll = () => {
      // This updates the progress bar visually via CSS
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <div className="section-header" data-reveal="up">
          <h2 className="section-title">Certifications & Achievements</h2>
          <p className="section-subtitle">Professional credentials and milestones</p>
          <div className="title-line"></div>
        </div>

        <div className="achievements-grid" data-reveal="up" style={{ '--reveal-delay': '100ms' }}>
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-number">{achievement.number}</div>
              <div className="achievement-label">{achievement.label}</div>
            </div>
          ))}
        </div>

        {/* Auto-scroll controls */}
        <div className="scroll-controls" data-reveal="up" style={{ '--reveal-delay': '160ms' }}>
          <div className="scroll-status">
            <span className={`status-indicator ${isAutoScrolling ? 'active' : 'paused'}`}>
              {isAutoScrolling ? 'Auto-scrolling: ON' : 'Auto-scrolling: PAUSED'}
            </span>
            <button
              className="toggle-scroll-btn"
              onClick={toggleAutoScroll}
              title={isAutoScrolling ? 'Pause auto-scroll' : 'Start auto-scroll'}
            >
              {isAutoScrolling ? '⏸️ Pause' : '▶️ Play'}
            </button>
          </div>

          <div className="manual-scroll-buttons">
            <button
              className="scroll-btn left-btn"
              onClick={scrollLeft}
              title="Scroll left"
            >
              ←
            </button>
            <button
              className="scroll-btn right-btn"
              onClick={scrollRight}
              title="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        {/* Filter buttons */}
        <div className="certificates-filter" data-reveal="up" style={{ '--reveal-delay': '200ms' }}>
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Scrollable certificates container */}
        <div
          className="certificates-scroll-container"
          data-reveal="scale"
          style={{ '--reveal-delay': '240ms' }}
          ref={scrollContainerRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="certificates-scroll-content">
            {filteredCertificates.map(cert => (
              <div
                key={cert.id}
                className="certificate-card"
                onClick={toggleAutoScroll} // Click on card also toggles scrolling
              >
                <div className="certificate-icon">
                  <div className="icon">{cert.icon}</div>

                </div>
                <div className="certificate-content">
                  <h3 className="certificate-title">{cert.title}</h3>
                  <div className="certificate-meta">
                    <span className="issuer">{cert.issuer}</span>
                    <span className="date">{cert.date}</span>
                  </div>
                  {cert.location && (
                    <div className="certificate-location">
                      <FaMapMarkerAlt />
                      <span>{cert.location}</span>
                    </div>
                  )}
                  <p className="certificate-description">
                    {cert.description}
                  </p>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Certificate →
                  </a>

                </div>
                <div className="certificate-badge">
                  <span className={`badge-text ${cert.category === 'hackathon' || cert.category === 'competition' ? 'badge-award' : ''}`}>
                    {cert.award}
                  </span>
                </div>
                <div className="click-hint">
                  Click to {isAutoScrolling ? 'pause' : 'resume'} scroll
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll progress indicator */}
        <div className="scroll-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: scrollContainerRef.current
                  ? `${(scrollContainerRef.current.scrollLeft /
                    (scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth)) * 100 || 0}%`
                  : '0%'
              }}
            ></div>
          </div>
          <div className="progress-text">
            Scroll to view all certificates
          </div>
        </div>

        <div className="skills-summary" data-reveal="up" style={{ '--reveal-delay': '160ms' }}>
          <div className="summary-card">
            <h3>Technical Expertise</h3>
            <div className="expertise-list">
              <div className="expertise-item">
                <span className="expertise-category">Frontend:</span>
                <span className="expertise-skills">React, HTML, CSS, JavaScript</span>
              </div>
              <div className="expertise-item">
                <span className="expertise-category">Backend:</span>
                <span className="expertise-skills">Node.js, Python, Java</span>
              </div>

              <div className="expertise-item">
                <span className="expertise-category">Database:</span>
                <span className="expertise-skills">MongoDB, Firebase</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;