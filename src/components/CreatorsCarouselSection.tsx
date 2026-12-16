import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, UserCheck } from 'lucide-react';
import { COLLABORATIONS } from '../data/portfolioData';

const EXTENDED_CARDS = [
  ...COLLABORATIONS,
  {
    channel: 'Yash Studio Partners',
    focus: 'Packaging & Creative Edits Retainer',
    deliverables: ['16:9 Thumbnails', 'Motion Edits', 'Title Pairing'],
    quote:
      'Every upload ships with a sharper visual hook and cleaner storytelling. Having both ideation and design under one roof saves hours every week.',
    metric: 'Recurring Creator Support',
  },
];

export const CreatorsCarouselSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const slide = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section id="work" className="bg-[#153762] pt-8 pb-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Trusted by Leading Creators &amp; Brands
        </h2>

        <div className="relative mt-12">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous testimonial"
            className="hidden md:flex absolute -left-5 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#153762] shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Cards Row */}
          <div
            ref={scrollRef}
            className="grid gap-6 md:grid-cols-3"
          >
            {EXTENDED_CARDS.map((item) => (
              <article
                key={item.channel}
                className="flex flex-col justify-between rounded-2xl bg-white p-6 text-slate-900 shadow-xl"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EBF5FF] text-[#1D7EDB]">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {item.channel}
                      </h3>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.focus}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3 flex items-center justify-between text-[11px] font-semibold text-[#1D7EDB]">
                  <span>{item.metric}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next testimonial"
            className="hidden md:flex absolute -right-5 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#153762] shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
