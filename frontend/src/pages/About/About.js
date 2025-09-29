import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import Translate from '../../components/Translate/Translate';

const About = () => {
  return (
    <div className="about-page">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-text">🏛️ <Translate>GOVERNMENT OF INDIA</Translate></span>
              <span className="badge-subtext"><Translate>SPORTS AUTHORITY OF INDIA</Translate></span>
            </div>
            
            <h1><Translate>About SAI Sports Talent Platform</Translate></h1>
            <p className="hero-subtitle">
              <span className="highlight-text"><Translate>Revolutionizing</Translate></span> <Translate>sports talent identification across India through</Translate> 
              <span className="highlight-text"> <Translate>AI-powered</Translate></span> <Translate>assessment technology</Translate>
            </p>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">1M+</div>
                <div className="stat-label"><Translate>Athletes Assessed</Translate></div>
              </div>
              <div className="stat-item">
                <div className="stat-number">28</div>
                <div className="stat-label"><Translate>States Covered</Translate></div>
              </div>
              <div className="stat-item">
                <div className="stat-number">95%</div>
                <div className="stat-label"><Translate>Accuracy Rate</Translate></div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label"><Translate>Platform Access</Translate></div>
              </div>
            </div>
            
            <div className="hero-achievements">
              <div className="achievement-badge">
                <span className="achievement-icon">🏆</span>
                <span className="achievement-text"><Translate>National Excellence Award 2024</Translate></span>
              </div>
              <div className="achievement-badge">
                <span className="achievement-icon">🌟</span>
                <span className="achievement-text"><Translate>Digital India Initiative</Translate></span>
              </div>
              <div className="achievement-badge">
                <span className="achievement-icon">🚀</span>
                <span className="achievement-text"><Translate>AI Innovation Leader</Translate></span>
              </div>
            </div>
            
            <div className="hero-mission-brief">
              <div className="mission-icon">🎯</div>
              <div className="mission-text">
                <strong><Translate>Our Vision:</Translate></strong> <Translate>To democratize sports talent assessment and create equal opportunities for every aspiring athlete across India, regardless of their geographical location or economic background.</Translate>
              </div>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="hero-decorations">
            <div className="floating-element trophy">🏆</div>
            <div className="floating-element medal">🥇</div>
            <div className="floating-element star">⭐</div>
            <div className="floating-element rocket">🚀</div>
            <div className="floating-element target">🎯</div>
            <div className="floating-element india">🇮🇳</div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="content-wrapper">
            <div className="text-content">
              <h2><Translate>Our Mission</Translate></h2>
              <p><Translate>To democratize sports talent discovery across India by leveraging cutting-edge AI technology, making high-quality talent assessment accessible to athletes in every corner of the country.</Translate></p>
              <p><Translate>Our AI-powered platform breaks down geographical barriers and provides equal opportunities for aspiring athletes from every corner of India to showcase their potential.</Translate></p>
              <p><Translate>By leveraging cutting-edge artificial intelligence and machine learning technologies, we ensure that talent identification is fair, accurate, and accessible to all, regardless of location or economic background.</Translate></p>
            </div>
            <div className="image-content">
              <div className="mission-graphic">
                {/* Central rotating circle with trophy */}
                <div className="mission-circle">
                  🏆
                </div>
                
                {/* Orbiting rings */}
                <div className="orbit-ring orbit-ring-1"></div>
                <div className="orbit-ring orbit-ring-2"></div>
                
                {/* Floating mission icons */}
                <div className="mission-icon">🎯</div>
                <div className="mission-icon">⚡</div>
                <div className="mission-icon">🌟</div>
                <div className="mission-icon">🚀</div>
                
                {/* Connecting lines */}
                <div className="connection-line line-1"></div>
                <div className="connection-line line-2"></div>
                
                {/* Floating stats bubbles */}
                <div className="floating-stats">
                  <div className="stat-bubble"><Translate>1M+ Athletes</Translate></div>
                  <div className="stat-bubble"><Translate>28 States</Translate></div>
                  <div className="stat-bubble"><Translate>AI Powered</Translate></div>
                  <div className="stat-bubble"><Translate>24/7 Access</Translate></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="problem-section">
          <h2><Translate>The Challenge We Address</Translate></h2>
          <div className="problem-timeline">
            <div className="timeline-line"></div>
            <div className="problem-grid">
            <div className="problem-item">
              <div className="problem-icon">
                <i className="fas fa-map-marked-alt"></i>
              </div>
              <h3><Translate>Geographic Barriers</Translate></h3>
              <p><Translate>Many talented athletes in rural and remote areas lack access to standardized assessment facilities and opportunities to showcase their abilities.</Translate></p>
            </div>
            <div className="problem-item">
              <div className="problem-icon">
                <i className="fas fa-balance-scale"></i>
              </div>
              <h3><Translate>Inconsistent Evaluation</Translate></h3>
              <p><Translate>Traditional assessment methods often lack standardization and can be influenced by subjective factors, leading to unfair evaluations.</Translate></p>
            </div>
            <div className="problem-item">
              <div className="problem-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3><Translate>Limited Scalability</Translate></h3>
              <p><Translate>Manual assessment processes are time-consuming and cannot efficiently handle the large number of aspiring athletes across India.</Translate></p>
            </div>
            <div className="problem-item">
              <div className="problem-icon">
                <i className="fas fa-rupee-sign"></i>
              </div>
              <h3><Translate>Economic Constraints</Translate></h3>
              <p><Translate>High costs associated with traveling to assessment centers and specialized equipment create barriers for economically disadvantaged athletes.</Translate></p>
            </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="solution-section">
          <h2><Translate>Our Innovative Solution</Translate></h2>
          <div className="solution-content">
            <div className="solution-features">
              <div className="feature-item">
                <div className="feature-number">01</div>
                <div className="feature-content">
                  <h3><Translate>Mobile-First Platform</Translate></h3>
                  <p><Translate>Athletes can record their performance using just a smartphone, making the platform accessible even in remote areas with basic internet connectivity.</Translate></p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-number">02</div>
                <div className="feature-content">
                  <h3><Translate>AI-Powered Analysis</Translate></h3>
                  <p><Translate>Advanced computer vision and machine learning algorithms analyze videos to provide accurate, objective, and consistent performance measurements.</Translate></p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-number">03</div>
                <div className="feature-content">
                  <h3><Translate>Cheat Detection</Translate></h3>
                  <p><Translate>Sophisticated AI models detect anomalies, manipulations, and ensure the authenticity of recorded performances for fair assessment.</Translate></p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-number">04</div>
                <div className="feature-content">
                  <h3><Translate>Offline Capabilities</Translate></h3>
                  <p><Translate>Preliminary analysis can be performed on-device without continuous internet, enabling assessments in low-connectivity areas.</Translate></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="impact-section">
          <h2><Translate>Expected Impact</Translate></h2>
          <div className="impact-grid">
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3><Translate>Democratization</Translate></h3>
              <p><Translate>Equal access to talent assessment for athletes from all backgrounds and locations across India.</Translate></p>
            </div>
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3><Translate>Scalability</Translate></h3>
              <p><Translate>Ability to assess thousands of athletes simultaneously, dramatically increasing the reach of talent identification programs.</Translate></p>
            </div>
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3><Translate>Transparency</Translate></h3>
              <p><Translate>Objective, data-driven assessments that eliminate bias and provide clear, measurable performance metrics.</Translate></p>
            </div>
            <div className="impact-card">
              <div className="impact-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <h3><Translate>Efficiency</Translate></h3>
              <p><Translate>Streamlined talent identification process that reduces time and costs while improving accuracy and reach.</Translate></p>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="technology-section">
          <h2><Translate>Technology Stack</Translate></h2>
          <div className="tech-content">
            <div className="tech-category">
              <h3><Translate>Artificial Intelligence</Translate></h3>
              <div className="tech-items">
                <span><Translate>Computer Vision</Translate></span>
                <span><Translate>Machine Learning</Translate></span>
                <span><Translate>Deep Learning</Translate></span>
                <span><Translate>TensorFlow.js</Translate></span>
              </div>
            </div>
            <div className="tech-category">
              <h3><Translate>Frontend</Translate></h3>
              <div className="tech-items">
                <span><Translate>React.js</Translate></span>
                <span><Translate>Progressive Web App</Translate></span>
                <span><Translate>Responsive Design</Translate></span>
                <span><Translate>WebRTC</Translate></span>
              </div>
            </div>
            <div className="tech-category">
              <h3><Translate>Backend</Translate></h3>
              <div className="tech-items">
                <span><Translate>Node.js</Translate></span>
                <span><Translate>Express.js</Translate></span>
                <span><Translate>MongoDB</Translate></span>
                <span><Translate>Cloud Storage</Translate></span>
              </div>
            </div>
            <div className="tech-category">
              <h3><Translate>Security</Translate></h3>
              <div className="tech-items">
                <span><Translate>End-to-End Encryption</Translate></span>
                <span><Translate>JWT Authentication</Translate></span>
                <span><Translate>Data Privacy</Translate></span>
                <span><Translate>GDPR Compliance</Translate></span>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2><Translate>Our Team</Translate></h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-user-tie"></i>
              </div>
              <h4><Translate>SAI Technical Team</Translate></h4>
              <p><Translate>Sports Technology Experts</Translate></p>
              <span><Translate>Platform Development & Sports Science</Translate></span>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-brain"></i>
              </div>
              <h4><Translate>AI Research Team</Translate></h4>
              <p><Translate>Machine Learning Engineers</Translate></p>
              <span><Translate>Computer Vision & Algorithm Development</Translate></span>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-medal"></i>
              </div>
              <h4><Translate>Sports Experts</Translate></h4>
              <p><Translate>Former Athletes & Coaches</Translate></p>
              <span><Translate>Assessment Standards & Validation</Translate></span>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h4><Translate>Security Team</Translate></h4>
              <p><Translate>Cybersecurity Specialists</Translate></p>
              <span><Translate>Data Protection & Platform Security</Translate></span>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2><Translate>Join the Revolution</Translate></h2>
            <p><Translate>Be part of India's digital transformation in sports talent identification</Translate></p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                <Translate>Get Started Today</Translate>
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-large">
                <Translate>Contact Us</Translate>
              </Link>
            </div>
          </div>
        </section>
    </div>
  );
};

export default About;
