// src/components/ContactSection.jsx
import React, { useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaCheckCircle,
} from 'react-icons/fa';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://formspree.io/f/xlgevnrk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _subject: `Portfolio Contact: ${formData.subject}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 6000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (err) {
      setError('Failed to send message. Please try again later.');
      console.error('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-ambient-glow contact-glow-cyan" aria-hidden="true"></div>
      <div className="contact-ambient-glow contact-glow-violet" aria-hidden="true"></div>

      <div className="container contact-wrapper">
        <div className="section-header" data-reveal="up">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Let&apos;s collaborate on web apps, AI solutions, or your next big idea
          </p>
          <div className="title-line"></div>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-intro-card" data-reveal="left" style={{ '--reveal-delay': '60ms' }}>
              <div className="availability-pill">
                <span className="status-dot" aria-hidden="true"></span>
                Available for Internships &amp; Projects
              </div>
              <h3>Let&apos;s build something meaningful together</h3>
              <p>
                Whether you have a project opportunity, hackathon collaboration, or
                internship inquiry, feel free to reach out directly.
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Tirunelveli,Tamilnadu,India"
              target="_blank"
              rel="noopener noreferrer"
              className="info-card"
              data-reveal="left"
              style={{ '--reveal-delay': '130ms' }}
            >
              <div className="info-icon-box">
                <FaMapMarkerAlt />
              </div>
              <div className="info-content">
                <h4>Location</h4>
                <p>Tamil Nadu, India</p>
                <span className="info-link">View on Map →</span>
              </div>
            </a>

            <a
              href="tel:+919840994649"
              className="info-card"
              data-reveal="left"
              style={{ '--reveal-delay': '200ms' }}
            >
              <div className="info-icon-box">
                <FaPhoneAlt />
              </div>
              <div className="info-content">
                <h4>Phone</h4>
                <p>+91 98409 94649</p>
                <span className="info-link">Call Now →</span>
              </div>
            </a>

            <a
              href="mailto:velr012006@gmail.com"
              className="info-card"
              data-reveal="left"
              style={{ '--reveal-delay': '270ms' }}
            >
              <div className="info-icon-box">
                <FaEnvelope />
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <p>velr012006@gmail.com</p>
                <span className="info-link">Send Email →</span>
              </div>
            </a>

            <div className="contact-socials" data-reveal="left" style={{ '--reveal-delay': '330ms' }}>
              <span className="socials-label">Connect</span>
              <div className="socials-row">
                <a
                  href="https://github.com/velaug24it-bit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="social-pill"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/velraja018/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="social-pill"
                >
                  <FaLinkedinIn />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/vel_raj_04/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="social-pill"
                >
                  <FaInstagram />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className="contact-form-container"
            data-reveal="right"
            style={{ '--reveal-delay': '150ms' }}
          >
            <div className="form-header">
              <h3>Send a Message</h3>
              <span className="response-tag">Replies within 24h</span>
            </div>

            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">
                  <FaCheckCircle />
                </div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                <button
                  type="button"
                  className="reset-form-btn"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Vel Raj"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      minLength="2"
                      maxLength="50"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Subject *</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Project collaboration or opportunity"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    minLength="5"
                    maxLength="100"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about your project, timeline, or idea..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength="10"
                    maxLength="1000"
                  ></textarea>
                </div>

                {error && (
                  <div className="error-message">
                    <span className="error-icon">!</span>
                    {error}
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="submit-icon" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="form-note">
                  * Required fields. Your details are used only to reply to your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
