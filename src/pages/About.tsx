import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock } from 'lucide-react';
import '../styles/About.css';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h2>{t('about.title')}</h2>
          <p>Over a decade of excellence in creating beautiful memories.</p>
        </div>
      </section>

      <section className="about-content container">
        <div className="about-grid">
          <div className="about-image">
            <img src="/images/Decoration.jpeg" alt="Hall Decoration" />
          </div>
          <div className="about-text">
            <h3>Our Story</h3>
            <p>
              JIJAU Lawns and Mangal Karyalay was established with the vision of providing a premium yet affordable venue for the community in Nashik. We understand that a wedding is one of the most important days in a person's life, and we strive to make it perfect.
            </p>
            <p>
              Our venue features a blend of modern architecture and traditional aesthetics, making it suitable for all types of events. From grand weddings to intimate family gatherings, we have the space and expertise to handle it all.
            </p>
            
            <div className="features-grid">
              <div className="feature-item">
                <MapPin className="feature-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Heart of Nashik City</p>
                </div>
              </div>
              <div className="feature-item">
                <Clock className="feature-icon" />
                <div>
                  <h4>Capacity</h4>
                  <p>Up to 1500 Guests</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="facilities container">
        <div className="section-title">
          <h2>Our Facilities</h2>
        </div>
        <div className="facilities-grid">
          <div className="facility-card">
            <h4>AC & Non-AC Halls</h4>
            <p>Flexible options to suit your budget and weather conditions.</p>
          </div>
          <div className="facility-card">
            <h4>Changing Rooms</h4>
            <p>Well-furnished and private changing rooms for the bride and groom.</p>
          </div>
          <div className="facility-card">
            <h4>Power Backup</h4>
            <p>High-capacity generators to ensure uninterrupted celebrations.</p>
          </div>
          <div className="facility-card">
            <h4>Decoration</h4>
            <p>In-house decoration team with modern themes and fresh flowers.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
