import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CreatorTestimonial {
  id: string;
  name: string;
  handle: string;
  subscribers: string;
  avatar: string;
  initials: string;
  quote: string;
}

const CREATORS: CreatorTestimonial[] = [
  {
    id: 'nikhil-ecommerce',
    name: 'Nikhil Ecommerce (Replix)',
    handle: '@nikhil_X_Replix_ecommerce',
    subscribers: '86.6K SUBSCRIBERS',
    avatar: '/images/creators/nikhil-ecommerce.jpg',
    initials: 'NE',
    quote:
      'Yash understands ecommerce storytelling and turns complex product and business angles into high-CTR thumbnails that grab attention immediately. Every package arrives fast, clean, and ready to perform.',
  },
  {
    id: 'ecommeet',
    name: 'Ecommeet',
    handle: '@meetjain36',
    subscribers: '80.3K SUBSCRIBERS',
    avatar: '/images/creators/ecommeet.jpg',
    initials: 'EM',
    quote:
      'Working with Yash has made our upload workflow noticeably sharper. His visual hierarchy, bold hooks, and creative edits fit our channel vibe without ever feeling overdone.',
  },
  {
    id: 'bad-bet-adam',
    name: 'Bad Bet Adam',
    handle: '@BadBetAdam',
    subscribers: '239K SUBSCRIBERS',
    avatar: '/images/creators/bad-bet-adam.jpg',
    initials: 'BA',
    quote:
      'Yash brings strong pacing, punchy visual contrast, and clear instincts on what makes viewers click. Having sharp packaging and clean edits under one roof keeps our releases moving smoothly.',
  },
  {
    id: 'abhishek-singh',
    name: 'Abhishek Singh',
    handle: '@coachaksingh',
    subscribers: '10.8K SUBSCRIBERS',
    avatar: '/images/creators/abhishek-singh.jpg',
    initials: 'AS',
    quote:
      'Yash listens closely to the message of every video and translates self-improvement and coaching ideas into clean, high-impact visuals that connect with the audience right away.',
  },
];

// Extended track allows smooth 3-card sliding across all 4 start indices (0..3) on desktop
const SLIDE_TRACK: CreatorTestimonial[] = [...CREATORS, CREATORS[0], CREATORS[1]];

const CreatorAvatar: React.FC<{ src: string; name: string; initials: string }> = ({
  src,
  name,
  initials,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#EBF5FF] font-display text-base font-bold text-[#193A5E]">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      width={56}
      height={56}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-14 w-14 shrink-0 rounded-full border border-slate-200 object-cover"
    />
  );
};

export const CreatorsCarouselSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + CREATORS.length) % CREATORS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CREATORS.length);
  };

  const stepPercent = isDesktop ? 100 / 3 : 100;

  return (
    <section id="work" className="bg-[#193A5E] py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-10 text-center font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
          Trusted by Leading Creators &amp; Brands
        </h2>

        <div className="relative mx-auto max-w-6xl">
          {/* Left Circular Navigation Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous creator"
            className="hidden md:flex absolute -left-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#193A5E] shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Overflow-Hidden Sliding Viewport */}
          <div className="overflow-hidden py-4 -my-4">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translateX(-${activeIndex * stepPercent}%)` }}
            >
              {SLIDE_TRACK.map((creator, idx) => (
                <div
                  key={`${creator.id}-${idx}`}
                  className="w-full shrink-0 px-3 md:w-1/3"
                >
                  <article className="flex h-full flex-col rounded-2xl bg-white p-6 text-left shadow-xl">
                    <div className="flex items-center gap-3.5">
                      <CreatorAvatar
                        src={creator.avatar}
                        name={creator.name}
                        initials={creator.initials}
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold leading-snug text-[#141A24]">
                          {creator.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#5A6778] truncate">
                          {creator.handle} • {creator.subscribers}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#3E4C5E]">{creator.quote}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Right Circular Navigation Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next creator"
            className="hidden md:flex absolute -right-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#193A5E] shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dot Indicators & Mobile Quick Arrows */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous creator"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#193A5E] shadow-md cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {CREATORS.map((creator, i) => (
                <button
                  key={creator.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show ${creator.name}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === activeIndex ? 'w-7 bg-[#3898EC]' : 'w-2.5 bg-white/40 hover:bg-white/65'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next creator"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white text-[#193A5E] shadow-md cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
