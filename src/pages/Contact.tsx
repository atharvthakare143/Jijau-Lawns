import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import '../styles/Contact.css';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h2>{t('contact.title')}</h2>
          <p>We are here to help you plan your big day.</p>
        </div>
      </section>

      <section className="container contact-section">
        <div className="contact-grid">
          <div className="contact-info-cards">
            <div className="contact-card glass">
              <MapPin className="contact-icon" />
              <h4>{t('contact.address')}</h4>
              <p>Plot No. 12, Main Road, Pathardi Phata, Nashik, Maharashtra 422010</p>
            </div>
            <div className="contact-card glass">
              <Phone className="contact-icon" />
              <h4>{t('contact.phone')}</h4>
              <p>+91 98765 43210</p>
              <p>+91 91234 56789</p>
            </div>
            <div className="contact-card glass">
              <Mail className="contact-icon" />
              <h4>{t('contact.email')}</h4>
              <p>info@jijaulawns.com</p>
              <p>bookings@jijaulawns.com</p>
            </div>
          </div>

          <div className="contact-form-wrapper glass">
            <h3>Send Message</h3>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="tel" placeholder="Phone Number" required />
              <textarea placeholder="Your Message" rows={5} required></textarea>
              <button type="submit" className="btn-primary">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.806371055108!2d74.4164608!3d20.2668636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc258d4e70cbdd%3A0x20da8865fe7d1774!2z4KSc4KS_4KSc4KS-4KSKIOCksuClieCkqOCljeCkuCDgpIbgpKPgpL8g4KSu4KSC4KSX4KSy4KSV4KS+4KSw4KWN4KSv4KS+4KSy4KSv!5e0!3m2!1sen!2sin!4v1777574881759!5m2!1sen!2sin" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
