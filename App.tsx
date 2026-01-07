
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import InteractiveDemo from './components/InteractiveDemo';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import BackgroundParticles from './components/BackgroundParticles';

function App() {
  return (
    <div className="bg-[#0A0F1F] min-h-screen text-white overflow-x-hidden selection:bg-primary selection:text-secondary relative">
      <BackgroundParticles />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <HowItWorks />
        <InteractiveDemo />
        <Benefits />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
