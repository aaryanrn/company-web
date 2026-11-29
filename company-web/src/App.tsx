import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ConsoleHero } from './sections/ConsoleHero';
import { ToolGrid } from './sections/ToolGrid';
import { TaglineReveal } from './sections/TaglineReveal';
import { Services } from './sections/Services';
import { ProcessShowcase } from './sections/ProcessShowcase';
import { OffshoreAnswers } from './sections/OffshoreAnswers';
import { EngagementModels } from './sections/EngagementModels';
import { Faq } from './sections/Faq';
import { ContactSection } from './sections/ContactSection';
import { siteContent } from './data/siteContent';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { PalettePicker } from './components/PalettePicker';

export function App() {
  const [selectedInterest, setSelectedInterest] = useState<string>(
    siteContent.contact.interestOptions[0]
  );
  useSmoothScroll();

  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--on-accent)]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10 bg-[var(--bg-canvas)]">
        <ConsoleHero />
        <ToolGrid />
        <TaglineReveal />
        <Services onSelectInterest={setSelectedInterest} />
        <ProcessShowcase />
        <OffshoreAnswers />
        <EngagementModels onSelectInterest={setSelectedInterest} />
        <Faq />
        <ContactSection selectedInterest={selectedInterest} onSelectInterest={setSelectedInterest} />
      </main>
      <Footer />
      <PalettePicker />
    </div>
  );
}

export default App;
