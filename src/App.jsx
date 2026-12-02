import { useState } from 'react';
import Navbar from './components/Navbar';
import { ScrollRulerRail } from './components/ScrollPrimitives';
import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import ServicesSection from './components/ServicesSection';
import CadAutomationSection from './components/CadAutomationSection';
import IndustriesSection from './components/IndustriesSection';
import WorkflowSection from './components/WorkflowSection';
import PortfolioSection from './components/PortfolioSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="app-shell">
      <a className="sr-only" href="#main-content">
        Skip to main content
      </a>

      <Navbar />
      <ScrollRulerRail />

      <main id="main-content">
        <HeroSection />
        <IntroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <CadAutomationSection onSelectService={setSelectedService} />
        <IndustriesSection />
        <WorkflowSection />
        <PortfolioSection />
        <AboutSection />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <Footer />
    </div>
  );
}
