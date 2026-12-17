import { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar, type ActivePage } from './components/Navbar';
import { HeroSection } from './components/HeroSection';

const IntroAndStatsSection = lazy(() =>
  import('./components/IntroAndStatsSection').then((m) => ({ default: m.IntroAndStatsSection }))
);
const PortfolioGallerySection = lazy(() =>
  import('./components/PortfolioGallerySection').then((m) => ({
    default: m.PortfolioGallerySection,
  }))
);
const CreatorsCarouselSection = lazy(() =>
  import('./components/CreatorsCarouselSection').then((m) => ({
    default: m.CreatorsCarouselSection,
  }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const InternetPresenceSection = lazy(() =>
  import('./components/InternetPresenceSection').then((m) => ({
    default: m.InternetPresenceSection,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const InquiryFormSection = lazy(() =>
  import('./components/InquiryFormSection').then((m) => ({ default: m.InquiryFormSection }))
);
const ClosingConvinceSection = lazy(() =>
  import('./components/ClosingConvinceSection').then((m) => ({
    default: m.ClosingConvinceSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const WorkPage = lazy(() =>
  import('./components/WorkPage').then((m) => ({ default: m.WorkPage }))
);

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
          <Suspense fallback={<div className="min-h-screen bg-[#F4F6F9]" />}>
            <WorkPage />
          </Suspense>
        ) : (
          <>
            <HeroSection />
            <Suspense fallback={<div className="min-h-[400px] bg-white" />}>
              <IntroAndStatsSection onOpenWork={() => handleNavigate('work', '#work-hero')} />
              <PortfolioGallerySection id="portfolio-gallery" initialCount={9} />
              <CreatorsCarouselSection />
              <ProcessSection />
              <ServicesSection />
              <InternetPresenceSection />
              <FaqSection />
              <InquiryFormSection />
              <ClosingConvinceSection />
            </Suspense>
          </>
        )}
      </main>

      <Suspense fallback={null}>
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    </div>
  );
}

export default App;
