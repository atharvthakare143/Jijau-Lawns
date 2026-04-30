import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.booking': 'Booking',
    'nav.contact': 'Contact',
    'hero.title': 'JIJAU Lawns And MangalKaryalay',
    'hero.tagline': 'Perfect Place for Your Special Moments',
    'hero.cta': 'Book Now',
    'about.title': 'About Us',
    'services.title': 'Our Services',
    'gallery.title': 'Our Gallery',
    'booking.title': 'Book Your Event',
    'contact.title': 'Contact Us',
    'footer.rights': 'All Rights Reserved.',
    'services.hall': 'Hall Booking',
    'services.catering': 'Catering Services',
    'common.viewMore': 'View More',
    'booking.name': 'Full Name',
    'booking.phone': 'Phone Number',
    'booking.date': 'Event Date',
    'booking.type': 'Event Type',
    'booking.submit': 'Submit Booking',
    'contact.address': 'Shingve-Yeola Road, Shingve, Maharashtra 423104',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'admin.login': 'Admin Login',
    'admin.logout': 'Logout',
    'welcome.message': 'Welcome to JIJAU Lawns And MangalKaryalay',
    'welcome.sub': 'Best venue for weddings, engagements, and special events',
    'home.creative.title': 'Create Memories That Last A Lifetime',
    'home.creative.desc': 'At JIJAU Lawns, we don\'t just host events; we curate experiences. Our grand venue and dedicated staff ensure that your special day is as perfect as you imagined.',
    'home.creative.badge': 'Years of Joy',
    'home.offer': 'What We Offer',
    'home.learnMore': 'Learn More',
    'home.testimonials': 'What Our Clients Say',
    'home.cta.title': 'Ready To Start Your Journey?',
    'home.cta.desc': 'Book your dates now and get a special 10% discount on early bookings.',
    'booking.hero.title': 'Reserve Your Joy',
    'booking.form.title': 'Booking Form',
    'booking.special': 'Special Requirements',
    'booking.confirm': 'Confirm Booking Request',
    'booking.support': 'Quick Support',
    'booking.perk.power': '24/7 Power',
    'booking.perk.parking': 'Huge Parking',
    'booking.perk.ac': 'Full AC'
  },
  mr: {
    'nav.home': 'मुख्यपृष्ठ',
    'nav.about': 'आमच्याबद्दल',
    'nav.services': 'सेवा',
    'nav.gallery': 'गॅलरी',
    'nav.booking': 'बुकिंग',
    'nav.contact': 'संपर्क',
    'hero.title': 'जिजाऊ लॉन्स आणि मंगल कार्यालय',
    'hero.tagline': 'तुमच्या खास क्षणांसाठी योग्य ठिकाण',
    'hero.cta': 'आत्ताच बुक करा',
    'about.title': 'आमच्याबद्दल माहिती',
    'services.title': 'आमच्या सेवा',
    'gallery.title': 'आमची गॅलरी',
    'booking.title': 'तुमचा कार्यक्रम बुक करा',
    'contact.title': 'आमच्याशी संपर्क साधा',
    'footer.rights': 'सर्व हक्क राखीव.',
    'services.hall': 'हॉल बुकिंग',
    'services.catering': 'कॅटरिंग सेवा',
    'common.viewMore': 'अधिक पहा',
    'booking.name': 'पूर्ण नाव',
    'booking.phone': 'फोन नंबर',
    'booking.date': 'कार्यक्रमाची तारीख',
    'booking.type': 'कार्यक्रमाचा प्रकार',
    'booking.submit': 'बुकिंग सबमिट करा',
    'contact.address': 'शिंगवे-येवला रोड, शिंगवे, महाराष्ट्र ४२३१०४',
    'contact.phone': 'फोन',
    'contact.email': 'ईमेल',
    'admin.login': 'अ‍ॅडमिन लॉगिन',
    'admin.logout': 'लॉगआउट',
    'welcome.message': 'आमच्या JIJAU Lawns And MangalKaryalay मध्ये आपले स्वागत आहे',
    'welcome.sub': 'लग्न, साखरपुडा आणि इतर समारंभांसाठी उत्तम व्यवस्था',
    'home.creative.title': 'अविस्मरणीय आठवणी तयार करा',
    'home.creative.desc': 'जिजाऊ लॉन्समध्ये, आम्ही फक्त कार्यक्रम आयोजित करत नाही; आम्ही अनुभव देतो. आमचे भव्य ठिकाण आणि समर्पित कर्मचारी तुमचा दिवस खास बनवतील.',
    'home.creative.badge': 'आनंदाची वर्षे',
    'home.offer': 'आम्ही काय ऑफर करतो',
    'home.learnMore': 'अधिक माहिती',
    'home.testimonials': 'आमचे ग्राहक काय म्हणतात',
    'home.cta.title': 'तुमचा प्रवास सुरू करण्यास तयार आहात?',
    'home.cta.desc': 'तुमच्या तारखा आत्ताच बुक करा आणि लवकर बुकिंगवर १०% खास सूट मिळवा.',
    'booking.hero.title': 'तुमचा आनंद आरक्षित करा',
    'booking.form.title': 'बुकिंग फॉर्म',
    'booking.special': 'विशेष आवश्यकता',
    'booking.confirm': 'बुकिंग विनंतीची पुष्टी करा',
    'booking.support': 'त्वरित मदत',
    'booking.perk.power': '२४/७ वीज',
    'booking.perk.parking': 'मोठे पार्किंग',
    'booking.perk.ac': 'पूर्ण ए.सी.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'mr' || saved === 'en') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
