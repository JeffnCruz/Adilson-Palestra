import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhyDeltanova from './components/WhyDeltanova';
import TreatmentUniverses from './components/TreatmentUniverses';
import Profiles from './components/Profiles';
import GrowthPartner from './components/GrowthPartner';
import Technologies from './components/Technologies';
import ContactCTA from './components/ContactCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div 
      className="antialiased text-[#182126] bg-[#FAFAFA] font-light selection:bg-[#BBA88E] selection:text-white" 
    >
      <Navigation />
      <Hero />
      <WhyDeltanova />
      <TreatmentUniverses />
      <Profiles />
      <GrowthPartner />
      <Technologies />
      <ContactCTA />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
