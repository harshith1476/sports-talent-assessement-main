import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Home.css';
import Translate from '../../components/Translate/Translate';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1><Translate>SAI Sports Talent Platform</Translate></h1>
              <p>
                <Translate>Democratizing sports talent identification across India with cutting-edge AI technology. Record, analyze, and showcase your athletic potential from anywhere.</Translate>
              </p>
              <div className="hero-buttons">
                {!isAuthenticated ? (
                  <>
                    <Link to="/register" className="btn btn-primary btn-large">
                      <Translate>Start Your Journey</Translate>
                    </Link>
                    <Link to="/about" className="btn btn-secondary btn-large">
                      <Translate>Learn More</Translate>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to={user?.userType === 'sai_official' ? '/sai-official' : '/dashboard'} className="btn btn-primary btn-large">
                      <Translate>Go to Dashboard</Translate>
                    </Link>
                    <Link to="/video-assessment" className="btn btn-secondary btn-large">
                      <Translate>Start Assessment</Translate>
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-graphic">
                <i className="fas fa-trophy hero-icon"></i>
                <div className="floating-elements">
                  <div className="element element-1"><i className="fas fa-running"></i></div>
                  <div className="element element-2"><i className="fas fa-dumbbell"></i></div>
                  <div className="element element-3"><i className="fas fa-medal"></i></div>
                  <div className="element element-4"><i className="fas fa-stopwatch"></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title"><Translate>Platform Features</Translate></h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-video"></i>
              </div>
              <h3><Translate>Video Assessment</Translate></h3>
              <p><Translate>Record fitness tests using your smartphone with AI-powered analysis for accurate performance measurement.</Translate></p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3><Translate>Cheat Detection</Translate></h3>
              <p><Translate>Advanced AI algorithms ensure fair assessment by detecting anomalies and preventing manipulation.</Translate></p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3><Translate>Performance Analytics</Translate></h3>
              <p><Translate>Get detailed insights into your performance with benchmarking against age and gender standards.</Translate></p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-gamepad"></i>
              </div>
              <h3><Translate>Gamification</Translate></h3>
              <p><Translate>Earn badges, compete on leaderboards, and track your progress with engaging game-like features.</Translate></p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-wifi"></i>
              </div>
              <h3><Translate>Offline Analysis</Translate></h3>
              <p><Translate>Perform preliminary analysis on your device without requiring continuous internet connectivity.</Translate></p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3><Translate>Multi-User Support</Translate></h3>
              <p><Translate>Separate portals for athletes, coaches, and SAI officials with role-based access and features.</Translate></p>
            </div>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="user-types">
        <div className="container">
          <h2 className="section-title"><Translate>Join as</Translate></h2>
          <div className="user-types-grid">
            <div className="user-type-card">
              <div className="user-type-icon athlete">
                <i className="fas fa-running"></i>
              </div>
              <h3><Translate>Athlete / Student</Translate></h3>
              <p><Translate>Record your fitness assessments, track progress, and showcase your talent to SAI officials.</Translate></p>
              <ul>
                <li><Translate>Video recording for fitness tests</Translate></li>
                <li><Translate>Performance tracking</Translate></li>
                <li><Translate>Progress analytics</Translate></li>
                <li><Translate>Achievement badges</Translate></li>
              </ul>
              {!isAuthenticated && (
                <Link to="/register?type=athlete" className="btn btn-primary">
                  <Translate>Join as Athlete</Translate>
                </Link>
              )}
            </div>
            <div className="user-type-card">
              <div className="user-type-icon coach">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3><Translate>Coach / Trainer</Translate></h3>
              <p><Translate>Monitor your athletes' progress, provide guidance, and help them improve their performance.</Translate></p>
              <ul>
                <li><Translate>Athlete management</Translate></li>
                <li><Translate>Performance monitoring</Translate></li>
                <li><Translate>Training recommendations</Translate></li>
                <li><Translate>Progress reports</Translate></li>
              </ul>
              {!isAuthenticated && (
                <Link to="/register?type=coach" className="btn btn-primary">
                  <Translate>Join as Coach</Translate>
                </Link>
              )}
            </div>
            <div className="user-type-card">
              <div className="user-type-icon official">
                <i className="fas fa-user-tie"></i>
              </div>
              <h3><Translate>SAI Official</Translate></h3>
              <p><Translate>Access comprehensive athlete data, evaluate talent, and make informed decisions for talent selection.</Translate></p>
              <ul>
                <li><Translate>Athlete database access</Translate></li>
                <li><Translate>Performance analytics</Translate></li>
                <li><Translate>Talent identification</Translate></li>
                <li><Translate>Report generation</Translate></li>
              </ul>
              {!isAuthenticated && (
                <Link to="/register?type=sai_official" className="btn btn-primary">
                  <Translate>Official Access</Translate>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label"><Translate>Athletes Registered</Translate></div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label"><Translate>Coaches Active</Translate></div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label"><Translate>SAI Officials</Translate></div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label"><Translate>Accuracy Rate</Translate></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2><Translate>Ready to Discover Your Athletic Potential?</Translate></h2>
            <p><Translate>Join thousands of athletes who are already using our platform to showcase their talent.</Translate></p>
            {!isAuthenticated ? (
              <Link to="/register" className="btn btn-primary btn-large">
                <Translate>Get Started Today</Translate>
              </Link>
            ) : (
              <Link to="/video-assessment" className="btn btn-primary btn-large">
                <Translate>Start Your Assessment</Translate>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
