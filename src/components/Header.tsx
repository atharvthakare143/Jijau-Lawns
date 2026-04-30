import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe, Phone } from 'lucide-react';
import '../styles/Header.css';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'nav.home' },
    { path: '/about', label: 'nav.about' },
    { path: '/services', label: 'nav.services' },
    { path: '/gallery', label: 'nav.gallery' },
    { path: '/booking', label: 'nav.booking' },
    { path: '/contact', label: 'nav.contact' },
  ];

  return (
    <header className="header glass">
      <div className="container header-container">
        <Link to="/" className="logo">
          <span className="logo-text">JIJAU</span>
          <span className="logo-sub">Lawns</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link 
                  to={link.path} 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button 
            className="lang-toggle" 
            onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
            title="Switch Language"
          >
            <Globe size={20} />
            <span>{language === 'en' ? 'मराठी' : 'English'}</span>
          </button>
          
          <a href="tel:+919876543210" className="call-btn btn-primary desktop-only">
            <Phone size={18} />
            <span>Call Now</span>
          </a>

          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''} glass`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link 
                to={link.path} 
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
          <li>
            <a href="tel:+919876543210" className="btn-primary mobile-call-btn">
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
