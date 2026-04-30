import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { Users, Utensils, Calendar, Star, Heart, Award, ShieldCheck, Zap } from 'lucide-react';
import '../styles/Home.css';

const Home: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: <Users size={40} />,
      title: 'services.hall',
      desc: 'Grand halls with majestic decor and AC comfort for up to 1500+ guests.',
      img: '/images/decoration.png',
      tag: 'Grandeur'
    },
    {
      icon: <Utensils size={40} />,
      title: 'services.catering',
      desc: 'Exquisite multi-cuisine catering featuring traditional Maharashtrian flavors.',
      img: '/images/catering.png',
      tag: 'Delicious'
    }
  ];

  const creativeFeatures = [
    { icon: <Heart className="float-icon" />, title: 'Pure Hospitality', desc: 'We treat every guest like family.' },
    { icon: <Award className="float-icon" />, title: 'Award Winning', desc: 'Nashik\'s most loved marriage hall.' },
    { icon: <ShieldCheck className="float-icon" />, title: 'Safe & Secure', desc: 'Fully fire-safety compliant and CCTV monitored.' },
    { icon: <Zap className="float-icon" />, title: 'Smart Tech', desc: 'Modern lighting and digital sound systems.' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url("/images/front portion.jpeg")' }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <p className="accent-text fade-in">{language === 'en' ? 'Welcome to' : 'स्वागत आहे'}</p>
          <h1 className="fade-in delay-1">{t('hero.title')}</h1>
          <p className="hero-tagline fade-in delay-2">{t('hero.tagline')}</p>
          <div className="hero-btns fade-in delay-3">
            <Link to="/booking" className="btn-primary">{t('hero.cta')}</Link>
            <Link to="/gallery" className="btn-outline-white">{t('nav.gallery')}</Link>
          </div>
          <div className="scroll-indicator">
            <div className="mouse"></div>
            <span>{language === 'en' ? 'Scroll Down' : 'खाली पहा'}</span>
          </div>
        </div>
      </section>

      {/* Welcome Section - Creative Layout */}
      <section className="creative-welcome container">
        <div className="welcome-wrapper">
          <div className="welcome-images">
            <div className="img-stack stack-1">
              <img src="/images/Saptpadi.jpeg" alt="Wedding Ritual" />
            </div>
            <div className="img-stack stack-2">
              <img src="/images/Haldi Decoration.jpeg" alt="Haldi" className="rotate-right" />
            </div>
            <div className="experience-badge">
              <span>10+</span>
              <p>{t('home.creative.badge')}</p>
            </div>
          </div>
          <div className="welcome-content">
            <span className="accent-text small">{language === 'en' ? 'Perfect Venue' : 'उत्तम ठिकाण'}</span>
            <h2>{t('home.creative.title')}</h2>
            <p className="lead-text">{t('home.creative.desc')}</p>
            
            <div className="feature-list">
              {creativeFeatures.map((f, i) => (
                <div key={i} className="feature-card-mini">
                  <div className="feature-icon-wrapper">{f.icon}</div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Creative Cards */}
      <section className="home-services">
        <div className="container">
          <div className="section-title">
            <span className="accent-text">{t('home.offer')}</span>
            <h2>{t('services.title')}</h2>
          </div>
          <div className="services-creative-grid">
            {services.map((service, index) => (
              <div key={index} className="creative-card">
                <div className="card-image">
                  <img src="/images/Decoration.jpeg" alt={t(service.title)} />
                  <div className="card-tag">{service.tag}</div>
                </div>
                <div className="card-content">
                  <div className="card-icon">{service.icon}</div>
                  <h3>{t(service.title)}</h3>
                  <p>{service.desc}</p>
                  <Link to="/services" className="card-link">{t('home.learnMore')} <span>&rarr;</span></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Stats Section */}
      <section className="stats-parallax" style={{ backgroundImage: 'linear-gradient(rgba(163,0,0,0.9), rgba(163,0,0,0.9)), url("/images/Interior.jpeg")', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div className="container stats-grid">
          <div className="stat-box">
            <Users size={50} />
            <h2 className="count">1500+</h2>
            <p>{language === 'en' ? 'Guest Capacity' : 'पाहुण्यांची क्षमता'}</p>
          </div>
          <div className="stat-box">
            <Calendar size={50} />
            <h2 className="count">500+</h2>
            <p>{language === 'en' ? 'Events Hosted' : 'आयोजित कार्यक्रम'}</p>
          </div>
          <div className="stat-box">
            <Star size={50} />
            <h2 className="count">4.8</h2>
            <p>{language === 'en' ? 'Customer Rating' : 'ग्राहक रेटिंग'}</p>
          </div>
          <div className="stat-box">
            <Utensils size={50} />
            <h2 className="count">100+</h2>
            <p>{language === 'en' ? 'Menu Varieties' : 'मेनूचे प्रकार'}</p>
          </div>
        </div>
      </section>

      {/* Creative Testimonial Section */}
      <section className="testimonial-section container">
        <div className="section-title">
          <span className="accent-text">{language === 'en' ? 'Testimonials' : 'अभिप्राय'}</span>
          <h2>{t('home.testimonials')}</h2>
        </div>
        <div className="testimonial-wrapper">
          <div className="testimonial-card glass">
            <div className="stars">★★★★★</div>
            <p>{language === 'en' ? '"The best wedding hall in Nashik! The management is very cooperative and the food is absolutely delicious. Highly recommended for any grand celebration."' : '"नाशिकमधील सर्वोत्तम विवाह हॉल! व्यवस्थापन अतिशय सहकार्य करणारे आहे आणि जेवण अत्यंत चविष्ट आहे. कोणत्याही भव्य समारंभासाठी नक्कीच शिफारस."'}</p>
            <div className="client-info">
              <div className="client-avatar">RK</div>
              <div>
                <h4>{language === 'en' ? 'Rahul Kulkarni' : 'राहुल कुलकर्णी'}</h4>
                <span>{language === 'en' ? 'Groom' : 'वर'}</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card glass">
            <div className="stars">★★★★★</div>
            <p>{language === 'en' ? '"Highly professional staff and very clean premises. The decoration was exactly how we wanted it. Our guests were impressed with the hospitality."' : '"अत्यंत व्यावसायिक कर्मचारी आणि अतिशय स्वच्छ जागा. सजावट आम्हाला हवी तशीच होती. आमच्या पाहुण्यांना आदरातिथ्याबद्दल खूप आनंद झाला."'}</p>
            <div className="client-info">
              <div className="client-avatar">SP</div>
              <div>
                <h4>{language === 'en' ? 'Snehal Patil' : 'स्नेहल पाटील'}</h4>
                <span>{language === 'en' ? 'Bride' : 'वधू'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Footer CTA */}
      <section className="creative-cta">
        <div className="container cta-content">
          <h2>{t('home.cta.title')}</h2>
          <p>{t('home.cta.desc')}</p>
          <div className="cta-btns">
            <Link to="/booking" className="btn-primary">{t('hero.cta')}</Link>
            <Link to="/contact" className="btn-outline">{t('nav.contact')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
