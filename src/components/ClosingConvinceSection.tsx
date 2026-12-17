import React, { useMemo, useState } from 'react';
import { PITCH_SLIDER_STAGES } from '../data/workData';

export const ClosingConvinceSection: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(100);
  const [imgFailed, setImgFailed] = useState(false);

  const stageIndex = useMemo(() => {
    if (sliderValue >= 90) return 5;
    if (sliderValue >= 72) return 4;
    if (sliderValue >= 54) return 3;
    if (sliderValue >= 36) return 2;
    if (sliderValue >= 18) return 1;
    return 0;
  }, [sliderValue]);

  const handleLetsWorkClick = () => {
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'mailto:yashverma94621@gmail.com';
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 px-4 sm:px-6">
      {/* 3D Perspective Room Grid Lines Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-slate-300/80"
      >
        {/* Perspective converging wall/floor lines */}
        <line x1="0" y1="0" x2="260" y2="180" stroke="currentColor" strokeWidth="1" />
        <line x1="1200" y1="0" x2="940" y2="180" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="600" x2="260" y2="420" stroke="currentColor" strokeWidth="1" />
        <line x1="1200" y1="600" x2="940" y2="420" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="140" x2="260" y2="230" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="280" x2="260" y2="290" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="430" x2="260" y2="355" stroke="currentColor" strokeWidth="1" />
        <line x1="1200" y1="140" x2="940" y2="230" stroke="currentColor" strokeWidth="1" />
        <line x1="1200" y1="280" x2="940" y2="290" stroke="currentColor" strokeWidth="1" />
        <line x1="1200" y1="430" x2="940" y2="355" stroke="currentColor" strokeWidth="1" />
        {/* Vertical perspective dividers */}
        <line x1="90" y1="0" x2="90" y2="600" stroke="currentColor" strokeWidth="1" />
        <line x1="180" y1="0" x2="180" y2="600" stroke="currentColor" strokeWidth="1" />
        <line x1="1020" y1="0" x2="1020" y2="600" stroke="currentColor" strokeWidth="1" />
        <line x1="1110" y1="0" x2="1110" y2="600" stroke="currentColor" strokeWidth="1" />
        {/* Top horizontal ceiling grid lines */}
        <line x1="180" y1="45" x2="1020" y2="45" stroke="currentColor" strokeWidth="1" />
        <line x1="220" y1="105" x2="980" y2="105" stroke="currentColor" strokeWidth="1" />
        <line x1="360" y1="0" x2="410" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="520" y1="0" x2="540" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="680" y1="0" x2="660" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="840" y1="0" x2="790" y2="160" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          ⚠️ Warning: This Slider Might
          <span className="block">Convince You to Work With Me</span>
        </h2>

        <p className="mt-2.5 mb-5 text-center text-sm text-[#475569]">
          (Side effects include better thumbnails and a solid creative collab.)
        </p>

        <div className="mx-auto max-w-4xl rounded-3xl bg-black px-8 py-12 text-center shadow-2xl md:py-16">
          <div className="min-h-[260px] flex flex-col items-center justify-center">
            {sliderValue >= 90 ? (
              <>
                {imgFailed ? (
                  <div className="mx-auto flex aspect-[16/10] w-[280px] sm:w-[340px] md:w-[380px] items-center justify-center rounded-sm border-[3px] border-white bg-neutral-900 p-6 text-sm font-medium text-neutral-300 shadow-lg">
                    Bhaisahab, aap convince ho gaye ya mai aur bolu?
                  </div>
                ) : (
                  <img
                    src="/images/convince-meme.png"
                    alt="Bhaisahab, aap convince ho gaye ya mai aur bolu?"
                    width={380}
                    height={235}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="mx-auto w-[280px] sm:w-[340px] md:w-[380px] h-auto rounded-sm border-[3px] border-white shadow-lg object-cover"
                  />
                )}

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleLetsWorkClick}
                    className="font-display text-3xl font-semibold text-[#2B8BE6] transition-colors hover:text-[#4BA8FF] md:text-4xl cursor-pointer"
                  >
                    Let&apos;s work
                  </button>
                </div>
              </>
            ) : (
              <div className="max-w-2xl space-y-6">
                <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-snug text-white">
                  &ldquo;{PITCH_SLIDER_STAGES[stageIndex]}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={handleLetsWorkClick}
                  className="font-display text-2xl font-semibold text-[#2B8BE6] transition-colors hover:text-[#4BA8FF] cursor-pointer"
                >
                  Let&apos;s work →
                </button>
              </div>
            )}
          </div>

          {/* Interactive Hard Sell -> More Hard Sell Slider Bar */}
          <div className="relative mx-auto mt-10 w-full max-w-2xl">
            <div className="relative flex h-5 items-center">
              <div className="h-[3px] w-full rounded-full bg-white" />

              <div
                className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md transition-[left] duration-75"
                style={{ left: `${sliderValue}%` }}
              />

              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="Hard Sell to More Hard Sell slider"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs font-medium italic text-white sm:text-sm">
              <span>Hard Sell</span>
              <span>More Hard Sell</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
