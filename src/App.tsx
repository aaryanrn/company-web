import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { CapabilitiesBento } from './sections/CapabilitiesBento';
import { ProcessShowcase } from './sections/ProcessShowcase';
import { CaseStudies } from './sections/CaseStudies';
import { EngagementModels } from './sections/EngagementModels';
import { ContactSection } from './sections/ContactSection';
import { siteContent } from './data/siteContent';
import { useTheme } from './hooks/useTheme';

export function App() {
  const [selectedInterest, setSelectedInterest] = useState<string>(
    siteContent.contact.interestOptions[0]
  );
  const { theme, toggleTheme } = useTheme();

  const handleSelectInterest = (interestValue: string): void => {
    setSelectedInterest(interestValue);
  };

  return (
    <div className="min-h-screen bg-transparent text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Manifesto />
        <CapabilitiesBento onSelectCapabilityInquiry={handleSelectInterest} />
        <ProcessShowcase />
        <CaseStudies />
        <EngagementModels onSelectModel={handleSelectInterest} />
        <ContactSection selectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
