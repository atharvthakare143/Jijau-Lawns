import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle } from 'lucide-react';
import '../styles/Services.css';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const cateringMenu = [
    { title: 'Standard Veg', items: ['Roti / Puri', 'Dal Fry', 'Jeera Rice', 'Two Sabzi', 'One Sweet', 'Papad / Salad'] },
    { title: 'Premium Veg', items: ['Butter Naan', 'Paneer Sabzi', 'Veg Kolhapuri', 'Dal Tadka', 'Pulao', 'Two Sweets', 'Ice Cream'] },
    { title: 'Standard Non-Veg', items: ['Chicken Rassa', 'Chicken Sukka', 'Bhakri / Chapati', 'Pulao', 'Salad'] },
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h2>{t('services.title')}</h2>
          <p>Everything you need for a grand celebration under one roof.</p>
        </div>
      </section>

      <section className="hall-details container">
        <div className="details-grid">
          <div className="details-text">
            <h3>{t('services.hall')}</h3>
            <p>Our hall is designed to accommodate large gatherings while maintaining an atmosphere of elegance and comfort.</p>
            <ul className="details-list">
              <li><CheckCircle size={18} /> Spacious Open Lawns for grand celebrations</li>
              <li><CheckCircle size={18} /> High-roof Pandals (Tents) for shade and elegance</li>
              <li><CheckCircle size={18} /> Vibrant Floral Arrangements & Majestic Stage Decor</li>
              <li><CheckCircle size={18} /> Capacity: 1500+ guests with ease</li>
              <li><CheckCircle size={18} /> Wide Entrance for grand Baraat processions</li>
            </ul>
          </div>
          <div className="details-image">
            <img src="/images/Decoration.jpeg" alt="Hall Decoration" />
          </div>
        </div>
      </section>

      <section className="catering-details container">
        <div className="details-grid reverse">
          <div className="details-image">
            <img src="/images/catering.png" alt="Catering" />
          </div>
          <div className="details-text">
            <h3>{t('services.catering')}</h3>
            <p>Taste is our priority. We offer a wide range of menu options with authentic flavors.</p>
            <div className="menu-cards">
              {cateringMenu.map((menu, idx) => (
                <div key={idx} className="menu-card glass">
                  <h4>{menu.title}</h4>
                  <ul>
                    {menu.items.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
