import { useState } from 'react';
import { AboutAbadeus } from './components/AboutAbadeus';
import { AppModal } from './components/AppModal';
import { EventSection } from './components/EventSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { MenuSection } from './components/MenuSection';
import { useEventData } from './hooks/useEventData';

export function App() {
  const { event, progress, products } = useEventData();
  const [appModalOpen, setAppModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#242424]">
      <Header onOpenAppModal={() => setAppModalOpen(true)} />

      <main>
        <Hero onOpenAppModal={() => setAppModalOpen(true)} />
        <HowItWorks />
        <EventSection event={event} />
        <AboutAbadeus />
        <MenuSection
          products={products}
          progress={progress}
          onOpenAppModal={() => setAppModalOpen(true)}
        />
        <FaqSection event={event} onOpenAppModal={() => setAppModalOpen(true)} />
      </main>

      <Footer event={event} />

      <AppModal isOpen={appModalOpen} onClose={() => setAppModalOpen(false)} />
    </div>
  );
}

export default App;
