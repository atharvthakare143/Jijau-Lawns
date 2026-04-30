import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Maximize2 } from 'lucide-react';
import '../styles/Gallery.css';

const Gallery: React.FC = () => {
  const { t } = useLanguage();
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    { src: '/images/hero.png', title: 'Main Hall' },
    { src: '/images/decoration.png', title: 'Stage Setup' },
    { src: '/images/catering.png', title: 'Food Area' },
    { src: '/images/couple.png', title: 'Ceremony' },
    { src: '/images/exterior.png', title: 'Entrance' },
    { src: '/images/engagement.png', title: 'Engagement' },
  ];

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="container">
          <h2>{t('gallery.title')}</h2>
          <p>Capturing the beautiful moments from our hosted events.</p>
        </div>
      </section>

      <section className="container gallery-section">
        <div className="gallery-grid">
          {images.map((img, idx) => (
            <div key={idx} className="gallery-item" onClick={() => setSelectedImg(img.src)}>
              <img src={img.src} alt={img.title} />
              <div className="gallery-overlay">
                <Maximize2 size={32} />
                <p>{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImg && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <button className="close-lightbox"><X size={40} /></button>
          <img src={selectedImg} alt="Enlarged" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default Gallery;
