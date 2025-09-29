import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { t } = useLanguage();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <i className="fas fa-trophy"></i>
          {t('siteName')}
        </Link>

        <button 
          className="mobile-menu-toggle" 
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <i className="fas fa-home"></i>
            {t('home')}
          </Link>
          <Link 
            to="/sports-category" 
            className={`nav-link ${location.pathname.startsWith('/sports-category') ? 'active' : ''}`}
          >
            <i className="fas fa-running"></i>
            {t('sports')}
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
          >
            <i className="fas fa-info-circle"></i>
            {t('about')}
          </Link>
          <Link 
            to="/contact" 
            className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
          >
            <i className="fas fa-envelope"></i>
            {t('contact')}
          </Link>
        </nav>

        <div className={`auth-section ${isMenuOpen ? 'nav-open' : ''}`}>
          <LanguageSelector />
          
          {isAuthenticated ? (
            <div className="user-menu-container">
              <button 
                className="user-menu-trigger"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-haspopup="true"
              >
                <span className="user-avatar">
                  <i className="fas fa-user-circle"></i>
                </span>
                <span className="user-name">{user.name}</span>
                <i className={`fas fa-chevron-${isMenuOpen ? 'up' : 'down'}`}></i>
              </button>
              
              <div className={`user-dropdown ${isMenuOpen ? 'show' : ''}`}>
                {user.userType === 'sai_official' ? (
                  <>
                    <Link 
                      to="/sai-official" 
                      className="dropdown-item"
                    >
                      <i className="fas fa-tachometer-alt"></i>
                      <span>{t('dashboard')}</span>
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button 
                      onClick={logout} 
                      className="dropdown-item"
                    >
                      <i className="fas fa-sign-out-alt"></i>
                      <span>{t('logout')}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/dashboard" 
                      className="dropdown-item"
                    >
                      <i className="fas fa-tachometer-alt"></i>
                      <span>{t('dashboard')}</span>
                    </Link>
                    <div className="dropdown-divider"></div>
                    <Link 
                      to="/training-recommendations" 
                      className="dropdown-item"
                    >
                      <i className="fas fa-dumbbell"></i>
                      <span>{t('trainingRecommendationsNav')}</span>
                    </Link>
                    <Link 
                      to="/regional-analytics" 
                      className="dropdown-item"
                    >
                      <i className="fas fa-chart-bar"></i>
                      <span>{t('regionalAnalyticsNav')}</span>
                    </Link>
                    <Link 
                      to="/help-faq" 
                      className="dropdown-item"
                    >
                      <i className="fas fa-question-circle"></i>
                      <span>{t('helpFaqNav')}</span>
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button 
                      onClick={logout} 
                      className="dropdown-item"
                    >
                      <i className="fas fa-sign-out-alt"></i>
                      <span>{t('logout')}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">
                {t('login')}
              </Link>
              <span className="divider">/</span>
              <Link to="/register" className="register-btn">
                {t('register')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
