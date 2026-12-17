import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BarChart3, Play } from 'lucide-react';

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
      {/* Upper White Row (pt-20 md:pt-24, zero bottom padding so portrait sits flush on blue bar) */}
      <div className="mx-auto max-w-6xl px-6 pt-20 md:pt-24 pb-0">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 lg:gap-4">
          {/* Left Column */}
          <div className="relative pb-12 md:col-span-6 md:pb-16">
            {/* Handwritten Tagline & Curved Yellow-Gold Arrow */}
            <div className="relative mb-2 flex items-end justify-end pr-2 sm:pr-6">
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                aria-hidden="true"
                className="mr-1 translate-y-4 text-[#F2C94C]"
              >
                <path
                  d="M6 38 C20 34, 34 22, 42 7 M42 7 L34 10 M42 7 L45 15"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="text-xl sm:text-2xl font-medium italic leading-tight text-[#3498DB] -rotate-6 inline-block"
                style={{ fontFamily: '"Caveat", cursive' }}
              >
                aka yashthumbnails
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight text-[#141A24] lg:text-[52px] leading-[1.1]">
              Yo, I&apos;m Yash Verma
            </h2>

            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#3E4C5E]">
              I help YouTube creators design click-worthy thumbnails, craft creative edits, and
              grow their channels.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWork}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#4BA8FF] to-[#1E7CE0] px-7 py-3 font-medium text-white shadow-[0_6px_18px_rgba(30,124,224,0.3)] transition hover:brightness-110 cursor-pointer"
              >
                My Work
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D5DCE6] bg-white px-7 py-3 font-medium text-[#141A24] transition hover:border-[#3498DB] hover:text-[#1E7CE0]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column — Enlarged Open Transparent Cutout Portrait */}
          <div className="relative flex items-end justify-center md:col-span-6 md:justify-end lg:pr-2">
            <div className="relative flex items-end justify-center">
              <img
                src="/images/yash-photo (2) (1).png"
                alt="Yash Verma"
                width={580}
                height={660}
                loading="lazy"
                decoding="async"
                className="relative z-10 -mb-[1px] block h-auto w-[360px] sm:w-[440px] md:w-[480px] lg:w-[540px] xl:w-[580px] max-w-none object-contain object-bottom select-none"
              />

              {/* 1. Photoshop (Ps) Badge (Top-Left of head) */}
              <div className="pointer-events-none absolute top-[8%] -left-6 sm:-left-10 z-20 flex h-12 w-12 -rotate-12 items-center justify-center rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50 shadow-md">
                <span className="font-display text-lg font-extrabold tracking-tight text-[#0B2240]">
                  Ps
                </span>
              </div>

              {/* 2. YouTube Icon Badge (Mid-Left near cheek/shoulder) */}
              <div className="pointer-events-none absolute top-[46%] -left-8 sm:-left-12 z-20 -rotate-12 rounded-2xl bg-[#FFE8EC] p-2.5 shadow-md">
                <div className="flex h-7 w-9 items-center justify-center rounded-lg bg-[#FF0000] text-white">
                  <Play className="h-3.5 w-3.5 fill-white" />
                </div>
              </div>

              {/* 3. Solid Blue Circular Experience Badge (Top-Right of head) */}
              <div className="pointer-events-none absolute top-[2%] -right-4 sm:-right-6 z-20 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#3CA4F0] to-[#1D78C8] shadow-lg">
                <svg
                  viewBox="0 0 112 112"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]"
                >
                  <defs>
                    <path
                      id="expCirclePath"
                      d="M 56, 56 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    />
                  </defs>
                  <text
                    fill="#FFFFFF"
                    fontSize="9.2"
                    fontWeight="600"
                    letterSpacing="1.65"
                  >
                    <textPath href="#expCirclePath" startOffset="0%">
                      Year Experience • Year Experience •
                    </textPath>
                  </text>
                </svg>
                <span className="relative z-10 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  03
                </span>
              </div>

              {/* 4. Growth Chart Badge (Mid-Right near shoulder) */}
              <div className="pointer-events-none absolute top-[48%] -right-5 sm:-right-8 z-20 rotate-6 rounded-2xl bg-[#EBF9EE] p-2.5 shadow-md">
                <BarChart3 className="h-7 w-7 text-[#16A34A]" strokeWidth={2.2} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blue Stats Bar Directly Underneath (Flush with bottom of cutout) */}
      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6" ref={statsRef}>
        <div className="grid grid-cols-1 gap-6 rounded-t-3xl bg-gradient-to-r from-[#2D8FE5] via-[#1C7CD6] to-[#1164B8] px-8 py-8 text-center text-white shadow-[0_20px_50px_rgba(17,100,184,0.3)] sm:grid-cols-3">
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
      <div className="-mt-12 h-12 bg-[#153762]" />
    </section>
  );
};
