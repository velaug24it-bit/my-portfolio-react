// src/components/AboutSection.jsx
import React, { useEffect, useRef, useState } from 'react';
import './AboutSection.css';

const STATS = [
  {
    target: 9.3,
    decimals: 1,
    suffix: '',
    label: 'Current CGPA / 10',
    tone: 'violet',
  },
  {
    target: 6,
    decimals: 0,
    suffix: '+',
    label: 'Hackathon wins',
    tone: 'amber',
  },
  {
    target: 10,
    decimals: 0,
    suffix: '+',
    label: 'Projects built',
    tone: 'orchid',
  },
  {
    target: 6,
    decimals: 0,
    suffix: '+',
    label: 'Domains explored',
    tone: 'indigo',
  },
];

const DOMAINS = [
  'Full Stack Dev',
  'Artificial Intelligence',
  'Computer Vision',
  'Backend & APIs',
  'Web Dev',
  'IoT',
];

const COLLEGE_STUDIES = [
  'Python, Java & C',
  'React & Node.js',
  'Flask & FastAPI',
  'MongoDB & MySQL',
  'ML & Computer Vision',
  'Networking & IoT 4.0',
];

const ACADEMIC_HIGHLIGHTS = [
  {
    badge: 'CGPA 9.3 / 10',
    title: 'Academic Excellence',
    detail:
      'Consistent high academic standing in B.Tech Information Technology with hands-on lab and team-lead project work.',
  },
  {
    badge: '2023 – 2024',
    title: 'Higher Secondary (HSC) — 85%',
    detail:
      'St. Joseph Matric Hr. Sec. School · Computer Science with Mathematics.',
  },
  {
    badge: 'NPTEL & Industry',
    title: 'Coursework & Internship',
    detail:
      'Python & IoT Industry 4.0 (NPTEL), Networking Basics (Coursera), and Full Stack Intern at HIG AI Automation LLP.',
  },
];

const EXPERTISE_GROUPS = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'AI / ML & Vision',
    items: ['Machine Learning', 'Computer Vision', 'OpenCV', 'YOLOv8'],
  },
  {
    category: 'Tools & Hosting',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Netlify'],
  },
];

const PROFICIENCY_SKILLS = [
  { name: 'React.js & Frontend UI', level: 90, gradient: 'linear-gradient(90deg, #38bdf8, #818cf8)' },
  { name: 'Python, Flask & FastAPI', level: 85, gradient: 'linear-gradient(90deg, #60a5fa, #a855f7)' },
  { name: 'Node.js & Express.js', level: 80, gradient: 'linear-gradient(90deg, #34d399, #38bdf8)' },
  { name: 'MongoDB & MySQL', level: 80, gradient: 'linear-gradient(90deg, #4ade80, #22d3ee)' },
  { name: 'AI / ML & Computer Vision', level: 80, gradient: 'linear-gradient(90deg, #a855f7, #ec4899)' },
  { name: 'UI / UX & Responsive Design', level: 85, gradient: 'linear-gradient(90deg, #f472b6, #fb923c)' },
];

const AboutSection = () => {
  const statsCardRef = useRef(null);
  const expertiseRef = useRef(null);
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const [expertiseVisible, setExpertiseVisible] = useState(false);
  const [displayValues, setDisplayValues] = useState(
    STATS.map((stat) => (stat.decimals ? '0.0' : '0'))
  );

  useEffect(() => {
    const cardEl = statsCardRef.current;
    if (!cardEl || hasAnimatedStats) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const startCountUp = () => {
      setHasAnimatedStats(true);

      if (prefersReducedMotion) {
        setDisplayValues(
          STATS.map((stat) =>
            stat.decimals ? stat.target.toFixed(stat.decimals) : `${stat.target}`
          )
        );
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const rawProgress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - rawProgress, 3);

        setDisplayValues(
          STATS.map((stat) => {
            const current = stat.target * eased;
            return stat.decimals
              ? current.toFixed(stat.decimals)
              : `${Math.round(current)}`;
          })
        );

        if (rawProgress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(cardEl);
    return () => observer.disconnect();
  }, [hasAnimatedStats]);

  useEffect(() => {
    const panelEl = expertiseRef.current;
    if (!panelEl || expertiseVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setExpertiseVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(panelEl);
    return () => observer.disconnect();
  }, [expertiseVisible]);

  const handleCardMouseMove = (e) => {
    const card = statsCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="about" className="about-section">
      <div className="about-ambient-glow about-glow-violet" aria-hidden="true"></div>
      <div className="about-ambient-glow about-glow-amber" aria-hidden="true"></div>
      <div className="about-ambient-glow about-glow-teal" aria-hidden="true"></div>

      <div className="about-container">
        <div className="section-header" data-reveal="up">
          <h2 className="section-title about-headline">
            The <span className="story-highlight">short version</span> of my story
          </h2>
          <p className="section-subtitle">
            B.Tech Information Technology · Francis Xavier Engineering College, Tirunelveli
          </p>
          <div className="title-line"></div>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p data-reveal="up" style={{ '--reveal-delay': '180ms' }}>
              I am currently pursuing{' '}
              <strong>B.Tech Information Technology (2024–2028)</strong> at{' '}
              <strong>Francis Xavier Engineering College, Tirunelveli</strong>{' '}
              with a <strong>9.3 / 10 CGPA</strong>.
            </p>
            <p data-reveal="up" style={{ '--reveal-delay': '260ms' }}>
              I enjoy{' '}
              <strong>
                Full Stack Development, Artificial Intelligence, Computer Vision,
                IoT, and Web Technologies.
              </strong>
            </p>
            <p data-reveal="up" style={{ '--reveal-delay': '340ms' }}>
              Beyond coursework, I actively lead hackathon teams, apply classroom
              concepts to real-world prototypes, and continuously build scalable
              software solutions.
            </p>

            <div className="about-pills" aria-label="Core focus areas">
              {DOMAINS.map((domain, index) => (
                <span
                  key={domain}
                  className="domain-pill"
                  data-reveal="up"
                  style={{ '--reveal-delay': `${400 + index * 55}ms` }}
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          <div
            ref={statsCardRef}
            className="about-stats-card"
            data-reveal="scale"
            style={{ '--reveal-delay': '240ms' }}
            onMouseMove={handleCardMouseMove}
          >
            <div className="stats-spotlight" aria-hidden="true"></div>
            <div className="stats-grid">
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className="stat-item"
                  data-reveal="up"
                  style={{ '--reveal-delay': `${320 + index * 80}ms` }}
                >
                  <div className={`stat-value stat-tone-${stat.tone}`}>
                    {displayValues[index]}
                    {stat.suffix}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="college-studies-wrapper">
          <div
            className="college-card college-degree-card"
            data-reveal="left"
            style={{ '--reveal-delay': '140ms' }}
          >
            <div className="college-card-top">
              <div>
                <span className="college-kicker">COLLEGE &amp; STUDIES</span>
                <h3 className="college-degree-title">
                  B.Tech – Information Technology
                </h3>
                <p className="college-institution">
                  Francis Xavier Engineering College, Tirunelveli
                </p>
              </div>
              <div className="college-badges">
                <span className="cgpa-badge">CGPA 9.3 / 10</span>
                <span className="batch-badge">2024 – 2028</span>
              </div>
            </div>

            <p className="college-summary">
              My undergraduate studies bridge core computing foundations with
              modern full-stack engineering, AI-driven computer vision, and
              smart IoT systems—backed by national hackathon wins and real-world
              project leadership.
            </p>

            <div className="college-focus-group">
              <span className="focus-label">Core Studies &amp; Tech Stack</span>
              <div className="study-tags">
                {COLLEGE_STUDIES.map((subject) => (
                  <span key={subject} className="study-tag">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            className="college-card college-milestones-card"
            data-reveal="right"
            style={{ '--reveal-delay': '220ms' }}
          >
            <span className="college-kicker">ACADEMIC BACKGROUND</span>
            <h3 className="college-degree-title">Education &amp; Milestones</h3>
            <div className="milestone-list">
              {ACADEMIC_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="milestone-item">
                  <div className="milestone-header">
                    <h4>{item.title}</h4>
                    <span className="milestone-badge">{item.badge}</span>
                  </div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={expertiseRef}
          className="expertise-panel"
          data-reveal="up"
          style={{ '--reveal-delay': '180ms' }}
        >
          <div className="expertise-panel-header">
            <div>
              <span className="college-kicker">TECHNICAL EXPERTISE</span>
              <h3 className="college-degree-title">
                Languages, Frameworks &amp; Engineering Stack
              </h3>
            </div>
            <span className="batch-badge">Full Stack · AI/ML · Cloud</span>
          </div>

          <div className="expertise-columns">
            <div className="expertise-stack-grid">
              {EXPERTISE_GROUPS.map((group) => (
                <div key={group.category} className="expertise-group">
                  <span className="expertise-group-title">{group.category}</span>
                  <div className="expertise-chip-list">
                    {group.items.map((item) => (
                      <span key={item} className="expertise-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="expertise-bars">
              {PROFICIENCY_SKILLS.map((skill, index) => (
                <div key={skill.name} className="expertise-skill-row">
                  <div className="expertise-skill-meta">
                    <span className="expertise-skill-name">{skill.name}</span>
                    <span className="expertise-skill-pct">{skill.level}%</span>
                  </div>
                  <div className="expertise-bar-track">
                    <div
                      className="expertise-bar-fill"
                      style={{
                        width: expertiseVisible ? `${skill.level}%` : '0%',
                        background: skill.gradient,
                        transitionDelay: `${index * 90}ms`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
