import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, TrendingUp } from 'lucide-react';

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let raf = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return val;
}

interface IntroAndStatsSectionProps {
  onOpenWork?: () => void;
}

export const IntroAndStatsSection: React.FC<IntroAndStatsSectionProps> = ({ onOpenWork }) => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const clicks = useCountUp(169, inView);
  const designs = useCountUp(318, inView);
  const clients = useCountUp(30, inView);

  return (
    <section id="about-intro" className="relative bg-white">
      {/* Upper White Intro Block */}
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-12">
          {/* Left Bio + Dual CTAs */}
          <div className="md:col-span-7">
            {/* Handwritten annotation */}
            <div className="mb-1 flex items-center gap-1 pl-28 sm:pl-40">
              <span
                className="text-xl sm:text-2xl font-bold text-[#2B8AE8] -rotate-6 inline-block"
                style={{ fontFamily: '"Caveat", cursive' }}
              >
                aka yashthumbnails
              </span>
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none" className="text-[#2B8AE8]">
                <path
                  d="M4 4 C10 10, 12 16, 10 20 M10 20 L6 16 M10 20 L15 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Yo, I&apos;m Yash Verma
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              I help YouTube creators design click-worthy thumbnails, craft creative edits, and
              grow their channels.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWork}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#49A5F5] to-[#1D7EDB] px-7 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(29,126,219,0.32)] transition hover:brightness-110 cursor-pointer"
              >
                My Work
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#2B8AE8] hover:text-[#1D7EDB]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Creator Portrait & Floating Tool Badges */}
          <div className="relative flex justify-center md:col-span-5">
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center">
              {/* Circular Portrait Photo */}
              <div className="h-52 w-52 sm:h-60 sm:w-60 overflow-hidden rounded-full bg-[#CFE4FA] border-4 border-white shadow-xl">
                <img
                  src="/images/yash-photo.png"
                  alt="Yash Verma"
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Floating Ps Badge */}
              <div className="absolute top-6 left-2 z-20 flex h-11 w-11 -rotate-12 items-center justify-center rounded-xl bg-[#001E36] border-2 border-[#31A8FF] font-display text-sm font-extrabold text-[#31A8FF] shadow-lg">
                Ps
              </div>

              {/* Floating YouTube Badge */}
              <div className="absolute bottom-14 left-0 z-20 flex h-10 w-12 -rotate-6 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg">
                <Play className="h-4 w-4 fill-white" />
              </div>

              {/* Floating Circular Experience Seal */}
              <div className="absolute top-2 right-0 z-20 flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#2B8AE8]/50 bg-[#EBF5FF] text-center shadow-md">
                <div>
                  <div className="font-display text-lg font-extrabold leading-none text-[#1D7EDB]">
                    03+
                  </div>
                  <div className="text-[8px] font-bold uppercase tracking-wider text-[#153762]">
                    Years Exp
                  </div>
                </div>
              </div>

              {/* Floating Growth Badge */}
              <div className="absolute bottom-10 right-2 z-20 flex h-11 w-11 rotate-6 items-center justify-center rounded-xl bg-white border border-slate-200 text-emerald-500 shadow-lg">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Bright Blue Stats Pill Bar straddling White & Navy */}
      <div className="relative z-20 mx-auto -mt-14 max-w-5xl px-4 sm:px-6" ref={statsRef}>
        <div className="grid grid-cols-1 gap-6 rounded-3xl bg-gradient-to-r from-[#2891EC] via-[#1C7EDB] to-[#0C69C4] px-8 py-7 text-center text-white shadow-[0_20px_50px_rgba(12,105,196,0.35)] sm:grid-cols-3">
          <div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold">{clicks}M+</div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-sky-100">
              Thumbnails Clicks
            </div>
          </div>
          <div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold">{designs}+</div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-sky-100">
              Designs &amp; Edits Created
            </div>
          </div>
          <div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold">{clients}+</div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-sky-100">
              Creator Clients
            </div>
          </div>
        </div>
      </div>

      {/* Lower Navy Extension Spacer */}
      <div className=" -mt-14 h-14 bg-[#153762]" />
    </section>
  );
};
