import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Classes from './components/Classes';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-brand-dark text-white selection:bg-brand-orange selection:text-white">
      <Hero />
      <About />
      <Classes />
      <Schedule />
      <Gallery />
      <Testimonials />
      <InstagramSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default App;