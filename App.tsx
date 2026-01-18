
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Packages from './components/Packages';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ContactPopup from './components/ContactPopup';

const App: React.FC = () => {
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  const openPopup = () => setIsContactPopupOpen(true);
  const closePopup = () => setIsContactPopupOpen(false);

  return (
    <div className="min-h-screen selection:bg-amber-200 selection:text-black">
      <Header onContactClick={openPopup} />
      
      <main>
        <section id="home">
          <Hero onContactClick={openPopup} />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="services">
          <Services />
        </section>
        
        <section id="packages">
          <Packages />
        </section>

        <section id="why-choose-us">
          <WhyChooseUs />
        </section>
        
        <section id="portfolio">
          <Portfolio />
        </section>
        
        <section id="testimonials">
          <Testimonials />
        </section>
      </main>

      <Footer onContactClick={openPopup} />
      
      {isContactPopupOpen && (
        <ContactPopup onClose={closePopup} />
      )}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923117013491"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="WhatsApp Chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      </a>
    </div>
  );
};

export default App;
