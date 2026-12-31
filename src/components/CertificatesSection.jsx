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
  FaMapMarkerAlt,
  FaRedoAlt,
  FaExternalLinkAlt,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaEye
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

const CERTIFICATES = [
  {
    id: 1,
    title: 'TRANSPORT TECH 4.0 – Smart Mobility Hackathon',
    award: '1st Prize',
    issuer: 'Dept. of Mechanical Engineering, FXEC',
    location: 'Vannarpettai, Tirunelveli',
    date: '2026',
    description: 'Secured First Prize in the Smart Mobility Solutions Hackathon ("Smart Ideas for a Sustainable Tomorrow").',
    link: transportTechCert,
    fileType: 'image',
    defaultRotation: 0,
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
    fileType: 'image',
    defaultRotation: 0,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'image',
    defaultRotation: -90,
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
    fileType: 'pdf',
    defaultRotation: 0,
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
    fileType: 'image',
    defaultRotation: 0,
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
    fileType: 'image',
    defaultRotation: 0,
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
    fileType: 'pdf',
    defaultRotation: 0,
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
    fileType: 'pdf',
    defaultRotation: 0,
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
    fileType: 'pdf',
    defaultRotation: 0,
    icon: <FaPython />,
    category: 'data'
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All Certificates' },
  { id: 'hackathon', name: 'Hackathons' },
  { id: 'competition', name: 'Awards & Expos' },
  { id: 'experience', name: 'Experience' },
  { id: 'networking', name: 'Networking' },
  { id: 'backend', name: 'Backend' },
  { id: 'data', name: 'Python / Data' }
];

const ACHIEVEMENTS = [
  { number: '10+', label: 'Projects Completed' },
  { number: '6+', label: 'Hackathon & Expo Awards' },
  { number: '9.3', label: 'Current CGPA / 10' },
  { number: '14', label: 'Certificates' }
];

const CertificatesSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [modalRotation, setModalRotation] = useState(0);

  const scrollContainerRef = useRef(null);
  const progressFillRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);
  const scrollSpeed = 1;

  const filteredCertificates = activeFilter === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter(cert => cert.category === activeFilter);

  const updateScrollProgress = useCallback(() => {
    const container = scrollContainerRef.current;
    const fill = progressFillRef.current;
    if (!container || !fill) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const ratio = maxScroll > 0 ? Math.min(container.scrollLeft / maxScroll, 1) : 0;
    fill.style.transform = `scaleX(${ratio})`;
  }, []);

  const startAutoScroll = useCallback(() => {
    if (!scrollContainerRef.current || !isAutoScrolling || isHovering || selectedCert) return;

    autoScrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const maxScroll = container.scrollWidth - container.clientWidth;

        if (container.scrollLeft >= maxScroll - 1) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollSpeed, behavior: 'auto' });
        }
      }
    }, 16);
  }, [isAutoScrolling, isHovering, selectedCert, scrollSpeed]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
      autoScrollIntervalRef.current = null;
    }
  }, []);

  const toggleAutoScroll = useCallback(() => {
    setIsAutoScrolling(prev => !prev);
  }, []);

  const scrollLeft = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  }, []);

  const scrollRight = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  }, []);

  const openCertificateModal = useCallback((cert, e) => {
    if (e) e.stopPropagation();
    setSelectedCert(cert);
    setModalRotation(cert.defaultRotation || 0);
  }, []);

  const closeCertificateModal = useCallback(() => {
    setSelectedCert(null);
  }, []);

  const navigateModal = useCallback((direction) => {
    if (!selectedCert) return;
    const idx = filteredCertificates.findIndex(c => c.id === selectedCert.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + filteredCertificates.length) % filteredCertificates.length;
    const nextCert = filteredCertificates[nextIdx];
    setSelectedCert(nextCert);
    setModalRotation(nextCert.defaultRotation || 0);
  }, [filteredCertificates, selectedCert]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      updateScrollProgress();
    }
  }, [activeFilter, updateScrollProgress]);

  useEffect(() => {
    if (isAutoScrolling && !isHovering && !selectedCert) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }
    return () => stopAutoScroll();
  }, [isAutoScrolling, isHovering, selectedCert, startAutoScroll, stopAutoScroll]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return undefined;
    updateScrollProgress();
    container.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    return () => {
      container.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, [updateScrollProgress]);

  useEffect(() => {
    if (!selectedCert) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCertificateModal();
      } else if (event.key === 'ArrowRight') {
        navigateModal(1);
      } else if (event.key === 'ArrowLeft') {
        navigateModal(-1);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert, closeCertificateModal, navigateModal]);

  const isSideways = Math.abs(modalRotation % 180) === 90;

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <div className="section-header" data-reveal="up">
          <h2 className="section-title">Certifications &amp; Achievements</h2>
          <p className="section-subtitle">
            Verified awards, hackathon prizes, technical credentials, and milestones
          </p>
          <div className="title-line"></div>
        </div>

        <div className="achievements-grid" data-reveal="up" style={{ '--reveal-delay': '100ms' }}>
          {ACHIEVEMENTS.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-number">{achievement.number}</div>
              <div className="achievement-label">{achievement.label}</div>
            </div>
          ))}
        </div>

        <div className="scroll-controls" data-reveal="up" style={{ '--reveal-delay': '160ms' }}>
          <div className="scroll-status">
            <span className={`status-indicator ${isAutoScrolling ? 'active' : 'paused'}`}>
              {isAutoScrolling ? 'Auto-scrolling: ON' : 'Auto-scrolling: PAUSED'}
            </span>
            <button
              type="button"
              className="toggle-scroll-btn"
              onClick={toggleAutoScroll}
              title={isAutoScrolling ? 'Pause auto-scroll' : 'Start auto-scroll'}
            >
              {isAutoScrolling ? 'Pause' : 'Play'}
            </button>
          </div>

          <div className="manual-scroll-buttons">
            <button
              type="button"
              className="scroll-btn left-btn"
              onClick={scrollLeft}
              aria-label="Scroll certificates left"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              className="scroll-btn right-btn"
              onClick={scrollRight}
              aria-label="Scroll certificates right"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div className="certificates-filter" data-reveal="up" style={{ '--reveal-delay': '200ms' }}>
          {CATEGORIES.map(category => (
            <button
              key={category.id}
              type="button"
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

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
              <article
                key={cert.id}
                className="certificate-card"
                onClick={toggleAutoScroll}
              >
                <div className="cert-card-top">
                  <div className="certificate-icon">
                    <span className="icon">{cert.icon}</span>
                  </div>
                  <span
                    className={`badge-text ${
                      cert.category === 'hackathon' || cert.category === 'competition'
                        ? 'badge-award'
                        : ''
                    }`}
                  >
                    {cert.award}
                  </span>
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

                  <p className="certificate-description">{cert.description}</p>
                </div>

                <div className="cert-card-footer">
                  <button
                    type="button"
                    className="view-cert-btn"
                    onClick={(e) => openCertificateModal(cert, e)}
                  >
                    <FaEye />
                    <span>View Certificate</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="scroll-progress">
          <div className="progress-bar">
            <div className="progress-fill" ref={progressFillRef}></div>
          </div>
          <div className="progress-text">
            Click &ldquo;View Certificate&rdquo; to preview any certificate in full detail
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

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          role="presentation"
          onClick={closeCertificateModal}
        >
          <div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div className="cert-modal-meta-wrap">
                <span
                  className={`badge-text ${
                    selectedCert.category === 'hackathon' ||
                    selectedCert.category === 'competition'
                      ? 'badge-award'
                      : ''
                  }`}
                >
                  {selectedCert.award}
                </span>
                <h3 id="cert-modal-title">{selectedCert.title}</h3>
                <p className="cert-modal-sub">
                  {selectedCert.issuer}
                  {selectedCert.location ? ` · ${selectedCert.location}` : ''}
                  {selectedCert.date ? ` · ${selectedCert.date}` : ''}
                </p>
              </div>

              <div className="cert-modal-actions">
                {selectedCert.fileType === 'image' && (
                  <button
                    type="button"
                    className="cert-modal-action-btn"
                    onClick={() => setModalRotation(prev => prev + 90)}
                    title="Rotate certificate 90 degrees"
                  >
                    <FaRedoAlt />
                    <span>Rotate</span>
                  </button>
                )}

                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-action-btn"
                  title="Open in new tab"
                >
                  <FaExternalLinkAlt />
                  <span>Open</span>
                </a>

                <button
                  type="button"
                  className="cert-modal-close-btn"
                  onClick={closeCertificateModal}
                  aria-label="Close certificate popup"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className="cert-modal-viewer">
              {selectedCert.fileType === 'pdf' ? (
                <iframe
                  src={selectedCert.link}
                  title={selectedCert.title}
                  className="cert-modal-pdf"
                />
              ) : (
                <div className="cert-modal-img-stage">
                  <img
                    src={selectedCert.link}
                    alt={selectedCert.title}
                    className={`cert-modal-img ${isSideways ? 'is-sideways' : ''}`}
                    style={{ transform: `rotate(${modalRotation}deg)` }}
                  />
                </div>
              )}
            </div>

            <div className="cert-modal-footer">
              <p>{selectedCert.description}</p>
              {filteredCertificates.length > 1 && (
                <div className="cert-modal-nav">
                  <button
                    type="button"
                    className="cert-nav-btn"
                    onClick={() => navigateModal(-1)}
                  >
                    <FaChevronLeft />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="cert-nav-btn"
                    onClick={() => navigateModal(1)}
                  >
                    <span>Next</span>
                    <FaChevronRight />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesSection;
