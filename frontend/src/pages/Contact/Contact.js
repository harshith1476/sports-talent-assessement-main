import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';
import Translate from '../../components/Translate/Translate';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    contactType: 'general'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/contact', formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        contactType: 'general'
      });
    } catch (error) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header */}
        <section className="contact-header">
          <h1><Translate>Contact Us</Translate></h1>
          <p><Translate>Get in touch with the SAI Sports Talent Assessment Platform team</Translate></p>
        </section>

        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-container">
              <h2><Translate>Send us a Message</Translate></h2>
              
              {success && (
                <div className="alert alert-success">
                  <Translate>Thank you for your message! We'll get back to you soon.</Translate>
                </div>
              )}
              
              {error && (
                <div className="alert alert-error">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label"><Translate>Full Name</Translate></label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label"><Translate>Email Address</Translate></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contactType" className="form-label"><Translate>Contact Type</Translate></label>
                  <select
                    id="contactType"
                    name="contactType"
                    value={formData.contactType}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="general"><Translate>General Inquiry</Translate></option>
                    <option value="technical"><Translate>Technical Support</Translate></option>
                    <option value="assessment"><Translate>Assessment Help</Translate></option>
                    <option value="partnership"><Translate>Partnership</Translate></option>
                    <option value="feedback"><Translate>Feedback</Translate></option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label"><Translate>Subject</Translate></label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="What's this about?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label"><Translate>Your Message</Translate></label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Type your message here..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <div className="button-container">
                  <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i> <Translate>Sending...</Translate>
                      </>
                    ) : (
                      <Translate>Send Message</Translate>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="contact-info-section">
            <div className="info-container">
              <h2><Translate>Get in Touch</Translate></h2>
              <p><Translate>We're here to help you with any questions about the platform.</Translate></p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="method-info">
                    <h4><Translate>Email Support</Translate></h4>
                    <p>support@sai-talent.gov.in</p>
                    <small><Translate>Response within 24 hours</Translate></small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="method-info">
                    <h4><Translate>Phone Support</Translate></h4>
                    <p>+91-11-2436-8500</p>
                    <small><Translate>Mon-Fri, 9:00 AM - 6:00 PM IST</Translate></small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="method-info">
                    <h4><Translate>Office Address</Translate></h4>
                    <p><Translate>Sports Authority of India, Jawaharlal Nehru Stadium, New Delhi - 110003</Translate></p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="method-info">
                    <h4><Translate>Support Hours</Translate></h4>
                    <p><Translate>Monday - Friday: 9:00 AM - 6:00 PM</Translate></p>
                    <p><Translate>Saturday: 10:00 AM - 4:00 PM</Translate></p>
                    <p><Translate>Sunday: Closed</Translate></p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4><Translate>Follow SAI</Translate></h4>
                <div className="social-buttons">
                  <a href="https://twitter.com/sportsauthority" className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Follow SAI on Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://facebook.com/sportsauthorityofindia" className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Follow SAI on Facebook">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href="https://instagram.com/sportsauthorityofindia" className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Follow SAI on Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://youtube.com/sportsauthorityofindia" className="social-btn" target="_blank" rel="noopener noreferrer" aria-label="Follow SAI on YouTube">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How does the AI assessment work?</h4>
              <p>Our AI system analyzes your recorded videos using computer vision and machine learning to evaluate your performance, detect proper form, and provide accurate measurements.</p>
            </div>
            <div className="faq-item">
              <h4>What equipment do I need?</h4>
              <p>You only need a smartphone with a camera. The app works on most modern devices and doesn't require any special equipment.</p>
            </div>
            <div className="faq-item">
              <h4>How accurate are the assessments?</h4>
              <p>Our AI system has been trained on thousands of assessment videos and achieves over 95% accuracy in most fitness tests when proper recording guidelines are followed.</p>
            </div>
            <div className="faq-item">
              <h4>Can I retake an assessment?</h4>
              <p>Yes, you can retake assessments. However, there may be waiting periods between attempts to ensure fair evaluation.</p>
            </div>
            <div className="faq-item">
              <h4>How is my data protected?</h4>
              <p>We follow strict data protection protocols. Your personal information and assessment videos are encrypted and stored securely according to government standards.</p>
            </div>
            <div className="faq-item">
              <h4>Who can access my assessment results?</h4>
              <p>Only you, your assigned coaches (if any), and authorized SAI officials can access your assessment results. Data privacy is our top priority.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
