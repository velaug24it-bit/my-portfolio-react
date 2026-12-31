// src/components/SkillsSection.jsx
import React, { useEffect, useRef, useState } from 'react';
import './SkillsSection.css';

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
  {
    name: 'React.js & Frontend UI',
    level: 90,
    gradient: 'linear-gradient(90deg, #38bdf8, #818cf8)',
  },
  {
    name: 'Python, Flask & FastAPI',
    level: 85,
    gradient: 'linear-gradient(90deg, #60a5fa, #a855f7)',
  },
  {
    name: 'Node.js & Express.js',
    level: 80,
    gradient: 'linear-gradient(90deg, #34d399, #38bdf8)',
  },
  {
    name: 'MongoDB & MySQL',
    level: 80,
    gradient: 'linear-gradient(90deg, #4ade80, #22d3ee)',
  },
  {
    name: 'AI / ML & Computer Vision',
    level: 80,
    gradient: 'linear-gradient(90deg, #a855f7, #ec4899)',
  },
  {
    name: 'UI / UX & Responsive Design',
    level: 85,
    gradient: 'linear-gradient(90deg, #f472b6, #fb923c)',
  },
];

const SkillsSection = () => {
  const expertiseRef = useRef(null);
  const [expertiseVisible, setExpertiseVisible] = useState(false);

  useEffect(() => {
    const panelEl = expertiseRef.current;
    if (!panelEl || expertiseVisible) return undefined;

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

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="section-header" data-reveal="up">
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            Languages, frameworks, and tools across full-stack &amp; AI development
          </p>
          <div className="title-line"></div>
        </div>

        <div
          ref={expertiseRef}
          className="expertise-panel"
          data-reveal="up"
          style={{ '--reveal-delay': '120ms' }}
        >
          <div className="expertise-panel-header">
            <div>
              <span className="skills-kicker">TECHNICAL EXPERTISE</span>
              <h3 className="skills-panel-title">
                Languages, Frameworks &amp; Engineering Stack
              </h3>
            </div>
            <span className="skills-badge">Full Stack · AI/ML · Cloud</span>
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

export default SkillsSection;
