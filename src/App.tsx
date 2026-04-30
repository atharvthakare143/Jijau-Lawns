import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import Contact from './pages/Contact';

// Minimal Admin placeholder for now
const Admin = () => (
  <div className="container" style={{padding: '120px 20px', textAlign: 'center'}}>
    <div className="glass" style={{padding: '50px', borderRadius: '20px', maxWidth: '400px', margin: '0 auto'}}>
      <h2 style={{marginBottom: '30px'}}>Admin Login</h2>
      <form style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
        <input type="text" placeholder="Username" style={{padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
        <input type="password" placeholder="Password" style={{padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}} />
        <button className="btn-primary">Login</button>
      </form>
    </div>
  </div>
);

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;
