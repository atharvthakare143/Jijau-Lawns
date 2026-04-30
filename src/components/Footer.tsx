import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Globe, Users } from 'lucide-react';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <div className="logo white">
            <span className="logo-text white">JIJAU</span>
            <span className="logo-sub">Lawns</span>
          </div>
          <p className="footer-tagline">{t('hero.tagline')}</p>
          <div className="social-links">
            <a href="#" className="social-icon"><Globe /></a>
            <a href="#" className="social-icon"><Users /></a>
            <a href="https://wa.me/919876543210" className="social-icon"><Phone /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">{t('nav.home')}</a></li>
            <li><a href="/about">{t('nav.about')}</a></li>
            <li><a href="/services">{t('nav.services')}</a></li>
            <li><a href="/booking">{t('nav.booking')}</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <MapPin size={18} />
            <p>Plot No. 12, Main Road, Pathardi Phata, Nashik, Maharashtra 422010</p>
          </div>
          <div className="contact-item">
            <Phone size={18} />
            <p>+91 98765 43210</p>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <p>info@jijaulawns.com</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} JIJAU Lawns And MangalKaryalay. {t('footer.rights')}</p>
      </div>
      
      {/* Floating Buttons */}
      <div className="floating-actions">
        <a href="https://wa.me/919876543210" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
          <Phone size={24} />
        </a>
        <a href="tel:+919876543210" className="call-float">
          <Phone size={24} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
