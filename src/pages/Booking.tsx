import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, Phone, User, Calendar, Star, Info } from 'lucide-react';
import '../styles/Booking.css';

const Booking: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    type: 'Marriage',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <div className="booking-page">
      <div className="booking-hero">
        <div className="hero-overlay"></div>
        <div className="container booking-hero-content">
          <span className="accent-text white">{t('booking.hero.title')}</span>
          <h1>{t('booking.title')}</h1>
          <p>{t('welcome.sub')}</p>
        </div>
      </div>

      <div className="container">
        <div className="booking-wrapper">
          <div className="booking-form-card glass fade-in">
            {submitted ? (
              <div className="success-msg">
                <div className="check-anim">✓</div>
                <h3>Request Received!</h3>
                <p>Our event manager will call you shortly to discuss your requirements and confirm availability.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>Back to Form</button>
              </div>
            ) : (
              <>
                <div className="form-header">
                  <h3>{t('booking.form.title')}</h3>
                  <p>All fields are required</p>
                </div>
                <form onSubmit={handleSubmit} className="creative-form">
                  <div className="input-row">
                    <div className="input-group">
                      <label><User size={18} /> {t('booking.name')}</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="input-group">
                      <label><Phone size={18} /> {t('booking.phone')}</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="input-row">
                    <div className="input-group">
                      <label><Calendar size={18} /> {t('booking.date')}</label>
                      <input 
                        type="date" 
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div className="input-group">
                      <label><Star size={18} /> {t('booking.type')}</label>
                      <select 
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                      >
                        <option value="Marriage">Marriage Ceremony</option>
                        <option value="Engagement">Engagement Party</option>
                        <option value="Reception">Wedding Reception</option>
                        <option value="Birthday">Birthday Celebration</option>
                        <option value="Corporate">Corporate Event</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-group full-width">
                    <label><Info size={18} /> {t('booking.special')}</label>
                    <textarea 
                      placeholder="Tell us more about your event (optional)"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary full-btn">
                    {t('booking.confirm')} <Send size={18} />
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="booking-sidebar">
            <div className="info-card glass">
              <h4>{t('booking.support')}</h4>
              <p>For urgent bookings or price inquiries, directly call our manager.</p>
              <a href="tel:+919876543210" className="call-now-link">+91 98765 43210</a>
            </div>
            
            <div className="venue-perks">
              <div className="perk">
                <div className="perk-icon">⚡</div>
                <div className="perk-text">
                  <h5>{t('booking.perk.power')}</h5>
                  <p>Uninterrupted joy with high-speed backup.</p>
                </div>
              </div>
              <div className="perk">
                <div className="perk-icon">🚗</div>
                <div className="perk-text">
                  <h5>{t('booking.perk.parking')}</h5>
                  <p>Space for over 100+ vehicles inside.</p>
                </div>
              </div>
              <div className="perk">
                <div className="perk-icon">❄️</div>
                <div className="perk-text">
                  <h5>{t('booking.perk.ac')}</h5>
                  <p>Climate controlled halls for all seasons.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
