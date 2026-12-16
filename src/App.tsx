import { useEffect, useState } from 'react';
import { Navbar, type ActivePage } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroAndStatsSection } from './components/IntroAndStatsSection';
import { CreatorsCarouselSection } from './components/CreatorsCarouselSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { InternetPresenceSection } from './components/InternetPresenceSection';
import { FaqSection } from './components/FaqSection';
import { InquiryFormSection } from './components/InquiryFormSection';
import { Footer } from './components/Footer';
import { WorkPage } from './components/WorkPage';
import { PortfolioGallerySection } from './components/PortfolioGallerySection';

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');

  useEffect(() => {
    const img = new Image();
    img.src = '/images/yash-photo.png';
    img.onload = () => {
      const size = 64;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max(size / img.width, size / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (size - w) / 2, 0, w, h);

      const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (link) {
        link.href = canvas.toDataURL('image/png');
      }
    };
  }, []);

  const handleNavigate = (page: ActivePage, sectionHref?: string) => {
    setActivePage(page);

    requestAnimationFrame(() => {
      if (page === 'work' && (!sectionHref || sectionHref === '#work-hero')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (sectionHref) {
        const target = document.querySelector(sectionHref);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main>
        {activePage === 'work' ? (
          <WorkPage />
        ) : (
          <>
            <HeroSection />
            <IntroAndStatsSection onOpenWork={() => handleNavigate('work', '#work-hero')} />
            <PortfolioGallerySection id="portfolio-gallery" initialCount={9} />
            <CreatorsCarouselSection />
            <ProcessSection />
            <ServicesSection />
            <InternetPresenceSection />
            <FaqSection />
            <InquiryFormSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
