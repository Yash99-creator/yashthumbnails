import React, { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Heart, ThumbsUp, TrendingUp } from 'lucide-react';
import {
  CASE_STUDIES,
  PITCH_SLIDER_STAGES,
  WALL_OF_LOVE_COMMENTS,
} from '../data/workData';
import { PortfolioGallerySection } from './PortfolioGallerySection';
import { InquiryFormSection } from './InquiryFormSection';

const SafeThumbImg: React.FC<{
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}> = ({ src, alt, priority = false, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-900 p-3 text-center">
        <span className="text-[11px] font-semibold text-slate-400">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1280}
      height={720}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
};

export const WorkPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [sliderVal, setSliderVal] = useState(0);
  const rafRef = React.useRef<number>(0);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 110, damping: 24 });

  // Smooth parallax transforms per layer
  const pLeftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const pLeftY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const pRightX = useTransform(smoothX, [-1, 1], [14, -14]);
  const pRightY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const pBottomX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const pBottomY = useTransform(smoothY, [-1, 1], [10, -10]);

  const pitchStageIndex = useMemo(() => {
    if (sliderVal >= 98) return 5;
    if (sliderVal >= 78) return 4;
    if (sliderVal >= 58) return 3;
    if (sliderVal >= 38) return 2;
    if (sliderVal >= 18) return 1;
    return 0;
  }, [sliderVal]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const { clientX, clientY, currentTarget } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = currentTarget.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      rawMouseX.set(Math.max(-1, Math.min(1, nx)));
      rawMouseY.set(Math.max(-1, Math.min(1, ny)));
    });
  };

  return (
    <div className="bg-[#F4F6F9] text-slate-900">
      {/* 1. WORK HERO ("Thumbnails that stand out") — Enlarged Edge-Filling Collage */}
      <section
        id="work-hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => {
          rawMouseX.set(0);
          rawMouseY.set(0);
        }}
        className="relative flex min-h-[800px] lg:min-h-[900px] items-center justify-center overflow-hidden bg-[#F4F6F9] pt-56 pb-40 shadow-[inset_0_0_90px_rgba(15,23,42,0.08)]"
      >
        {/* Top-Left Primary Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pLeftX, y: pLeftY }}
          className="hidden md:block absolute -top-10 -left-10 z-10 w-[360px] lg:w-[440px] aspect-video -rotate-12 scale-75 lg:scale-100 origin-top-left overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/Indians and monsoon.jpg"
            alt="Indians and monsoon thumbnail"
          />
        </motion.div>

        {/* Upper-Left Fill Thumbnail (Beside Top-Left & Top Analytics Card) */}
        <motion.div
          style={prefersReduced ? undefined : { x: pLeftX, y: pLeftY }}
          className="hidden md:block absolute top-10 left-[14%] z-10 w-[330px] lg:w-[390px] aspect-video -rotate-6 scale-75 lg:scale-100 origin-top-left overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/hargharkikahani 5.jpg"
            alt="Har ghar ki kahani thumbnail"
          />
        </motion.div>

        {/* Top-Center Dark YouTube Studio Analytics Card */}
        <motion.div
          style={prefersReduced ? undefined : { x: pBottomX, y: pLeftY }}
          className="hidden md:block absolute top-16 left-1/2 -translate-x-[42%] z-20 w-[440px] lg:w-[500px] -rotate-2 scale-75 lg:scale-100 origin-top rounded-2xl border border-white/10 bg-[#1B1D1F] p-5 text-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-neutral-400">
            <span>YouTube Studio • Channel Analytics</span>
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-neutral-300">Views</span>
              <span className="font-semibold text-white">1.8M</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-300">Impressions click-through rate</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
                5.2%
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-300">Average view duration</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
                4:00
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </motion.div>

        {/* Mid-Left Rotated Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pLeftX, y: pLeftY }}
          className="hidden md:block absolute top-[25%] -left-28 lg:-left-20 z-10 w-[380px] lg:w-[450px] aspect-video -rotate-[98deg] scale-75 lg:scale-100 origin-center overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg src="/images/thumbnails/your mind 1.jpg" alt="Your mind thumbnail" />
        </motion.div>

        {/* Lower-Left Fill Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pLeftX, y: pBottomY }}
          className="hidden md:block absolute bottom-[10%] -left-16 lg:-left-12 z-10 w-[340px] lg:w-[400px] aspect-video -rotate-12 scale-75 lg:scale-100 origin-bottom-left overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/reality check 2.jpg"
            alt="Reality check thumbnail"
          />
        </motion.div>

        {/* Bottom-Left Dark YouTube Studio Ranking Card */}
        <motion.div
          style={prefersReduced ? undefined : { x: pBottomX, y: pBottomY }}
          className="hidden md:block absolute -bottom-6 left-[8%] z-20 w-[360px] lg:w-[420px] -rotate-6 scale-75 lg:scale-100 origin-bottom-left rounded-2xl border border-white/10 bg-[#1B1D1F] p-5 text-white shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2.5">
            <div>
              <p className="text-xs font-semibold text-white">Trending E-Com Breakdown</p>
              <p className="text-[11px] text-neutral-400">
                14 hours compared to your typical
              </p>
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-neutral-200">
              3 of 10 &gt;
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-neutral-400">Views</span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                3.0M
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-neutral-400">CTR</span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                3.6%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Upper-Right Fill Thumbnail (Inward Beside Top-Right) */}
        <motion.div
          style={prefersReduced ? undefined : { x: pRightX, y: pRightY }}
          className="hidden md:block absolute -top-8 right-[16%] z-10 w-[330px] lg:w-[390px] aspect-video rotate-6 scale-75 lg:scale-100 origin-top-right overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/prime day sales 3.jpg"
            alt="Prime day sales thumbnail"
          />
        </motion.div>

        {/* Top-Right Corner Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pRightX, y: pRightY }}
          className="hidden md:block absolute -top-12 -right-8 z-10 w-[360px] lg:w-[430px] aspect-video rotate-12 scale-75 lg:scale-100 origin-top-right overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/2 sucessful ecom. 1.jpg"
            alt="2 successful ecommerce thumbnail"
          />
        </motion.div>

        {/* Upper-Mid Right Rotated Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pRightX, y: pRightY }}
          className="hidden md:block absolute top-[24%] -right-28 lg:-right-20 z-10 w-[370px] lg:w-[440px] aspect-video rotate-[96deg] scale-75 lg:scale-100 origin-center overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/2 SUCCESSFUL entrepreneur 2.jpg"
            alt="2 successful entrepreneur thumbnail"
          />
        </motion.div>

        {/* Lower-Mid Right Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pRightX, y: pBottomY }}
          className="hidden md:block absolute bottom-[18%] -right-20 lg:-right-14 z-10 w-[360px] lg:w-[420px] aspect-video -rotate-6 scale-75 lg:scale-100 origin-right overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/Billionaire Trapped 1.jpg"
            alt="Billionaire Trapped thumbnail"
          />
        </motion.div>

        {/* Bottom-Left-Center Fill Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pBottomX, y: pBottomY }}
          className="hidden md:block absolute -bottom-16 left-[18%] z-10 w-[340px] lg:w-[400px] aspect-video -rotate-6 scale-75 lg:scale-100 origin-bottom overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg src="/images/thumbnails/day 12.jpg" alt="Day 12 thumbnail" />
        </motion.div>

        {/* Bottom-Center Hero Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pBottomX, y: pBottomY }}
          className="hidden md:block absolute -bottom-20 left-1/2 -translate-x-1/2 z-20 w-[400px] lg:w-[480px] aspect-video rotate-3 scale-75 lg:scale-100 origin-bottom overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg src="/images/thumbnails/ishan Sharma 2.jpg" alt="Ishan Sharma thumbnail" />
        </motion.div>

        {/* Bottom-Right Fill Thumbnail */}
        <motion.div
          style={prefersReduced ? undefined : { x: pRightX, y: pBottomY }}
          className="hidden md:block absolute -bottom-16 right-[4%] z-10 w-[370px] lg:w-[440px] aspect-video -rotate-12 scale-75 lg:scale-100 origin-bottom-right overflow-hidden rounded-xl border-4 border-white bg-slate-900 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
        >
          <SafeThumbImg
            src="/images/thumbnails/winning products.jpg"
            alt="Winning products thumbnail"
          />
        </motion.div>

        {/* Strict Center Text Safe Zone */}
        <div className="relative z-30 mx-auto max-w-[660px] px-6 py-8 text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-neutral-900 leading-[1.1] sm:whitespace-nowrap">
            Thumbnails that <span className="text-[#3898EC]">stand out</span>
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-center text-base sm:text-lg leading-relaxed text-neutral-600">
            I don&apos;t just design. I reverse-engineer why people click. No fluff. No templates.
            Just ideas that get noticed.
          </p>

          {/* Clean Mobile Thumbnail Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 md:hidden">
            {[
              '/images/thumbnails/Indians and monsoon.jpg',
              '/images/thumbnails/2 sucessful ecom. 1.jpg',
              '/images/thumbnails/ishan Sharma 2.jpg',
              '/images/thumbnails/winning products.jpg',
            ].map((src) => (
              <div
                key={src}
                className="aspect-video overflow-hidden rounded-xl border-2 border-white bg-slate-900 shadow-lg"
              >
                <SafeThumbImg src={src} alt="Thumbnail highlight" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MY DESIGNS IN ACTION */}
      <PortfolioGallerySection id="designs-in-action" initialCount={9} />

      {/* 3. BEHIND THE SCENES WINS */}
      <section className="bg-[#F4F7FA] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900">
              Behind the Scenes <span className="text-[#3898EC]">Wins</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              It&apos;s never just me designing for them - we figure it out together. They bring
              the vision, I bring the craft. And that&apos;s what makes it work.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                    <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                    <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-xs font-medium text-neutral-500">
                    {cs.client} — collaboration-log
                  </span>
                  <div className="w-10" />
                </div>

                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-5 flex flex-col justify-center space-y-3 rounded-2xl bg-[#EEF3F8] p-4 sm:p-5">
                    {cs.messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-sm ${
                          msg.isClient
                            ? 'self-start rounded-tl-sm bg-white text-neutral-800'
                            : 'self-end rounded-tr-sm bg-[#3898EC] text-white'
                        }`}
                      >
                        <div
                          className={`mb-0.5 text-[10px] font-bold ${
                            msg.isClient ? 'text-[#19385C]' : 'text-sky-100'
                          }`}
                        >
                          {msg.sender}
                        </div>
                        <p className="leading-relaxed">{msg.text}</p>
                        <div
                          className={`mt-1 text-right text-[9px] ${
                            msg.isClient ? 'text-neutral-400' : 'text-sky-100/80'
                          }`}
                        >
                          {msg.time}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-neutral-900">
                        {cs.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                        {cs.summary}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {cs.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3898EC]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 shadow-md">
                      <SafeThumbImg src={cs.featuredImage} alt={cs.title} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PITCH SLIDER */}
      <section className="relative overflow-hidden bg-white py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(25,51,82,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,51,82,0.08) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            transform: 'perspective(900px) rotateX(18deg) scale(1.15)',
            transformOrigin: 'center bottom',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            ⚠️ Warning: This Slider Might Convince You to Work With Me
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-neutral-600">
            (Side effects include better thumbnails and a solid creative collab.)
          </p>

          <div className="mt-10 rounded-3xl bg-black p-8 md:p-14 text-white shadow-2xl">
            <div className="min-h-[160px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={pitchStageIndex}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-snug text-white">
                    &ldquo;{PITCH_SLIDER_STAGES[pitchStageIndex]}&rdquo;
                  </p>

                  {sliderVal >= 98 && (
                    <div className="flex flex-col items-center gap-4 pt-2">
                      <div className="-rotate-2 rounded-2xl border border-white/15 bg-neutral-900 px-5 py-3 text-sm font-medium text-sky-300 shadow-lg">
                        😎 &ldquo;Me waiting for your video brief in my inbox.&rdquo;
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full bg-[#3898EC] px-8 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(56,152,236,0.45)] transition hover:bg-sky-400"
                      >
                        Let&apos;s work
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10">
              <input
                type="range"
                min={0}
                max={100}
                value={sliderVal}
                onChange={(e) => setSliderVal(Number(e.target.value))}
                aria-label="Convince slider"
                className="w-full accent-[#3898EC] cursor-pointer"
              />
              <div className="mt-2.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-400">
                <span>Hard Sell</span>
                <span className="text-[#3898EC]">{sliderVal}%</span>
                <span>More Hard Sell</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WALL OF LOVE */}
      <section className="bg-[#1E4068] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="inline-flex items-center justify-center gap-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              <span>Wall of Love</span>
              <Heart className="h-8 w-8 fill-rose-500 text-rose-500" />
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200/90">
              My clients&apos; audience thinks I should get an oscar for my thumbnail designs 😎
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {WALL_OF_LOVE_COMMENTS.map((item) => (
              <div
                key={item.author + item.comment}
                className="flex items-start gap-3.5 rounded-2xl bg-white p-5 text-neutral-900 shadow-lg"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E4068] font-display text-xs font-bold text-white">
                  {item.author.slice(1, 3).toUpperCase()}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-neutral-900">{item.author}</span>
                    <span className="text-[11px] text-neutral-400">{item.time}</span>
                    <span className="ml-auto rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D7EDB]">
                      {item.channel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{item.comment}</p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                    <ThumbsUp className="h-3.5 w-3.5 text-[#3898EC]" />
                    <span>{item.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InquiryFormSection />
    </div>
  );
};
