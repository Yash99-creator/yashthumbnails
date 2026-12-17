import React, { useState } from 'react';

export const ClosingConvinceSection: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(100);
  const [imgFailed, setImgFailed] = useState(false);

  const handleLetsWorkClick = () => {
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'mailto:yashverma94621@gmail.com';
    }
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <p className="mb-4 text-center text-sm text-[#475569]">
        (Side effects include better thumbnails and a solid creative collab.)
      </p>

      <div className="mx-auto max-w-4xl rounded-3xl bg-black px-8 py-12 text-center shadow-2xl md:py-16">
        {/* Meme Image Slot */}
        {imgFailed ? (
          <div className="mx-auto flex aspect-[4/3] w-[280px] sm:w-[340px] md:w-[380px] items-center justify-center rounded-sm border-[3px] border-white bg-neutral-900 p-6 text-sm font-medium text-neutral-300 shadow-lg">
            Me waiting for your video brief in my inbox.
          </div>
        ) : (
          <img
            src="/images/convince-meme.png"
            alt="Let's collaborate meme"
            width={380}
            height={285}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="mx-auto w-[280px] sm:w-[340px] md:w-[380px] h-auto rounded-sm border-[3px] border-white shadow-lg object-cover"
          />
        )}

        {/* Clickable CTA Heading */}
        <div className="mt-8">
          <button
            type="button"
            onClick={handleLetsWorkClick}
            className="font-display text-3xl font-semibold text-[#2B8BE6] transition-colors hover:text-[#4BA8FF] md:text-4xl cursor-pointer"
          >
            Let&apos;s work
          </button>
        </div>

        {/* Interactive Hard Sell -> More Hard Sell Slider Bar */}
        <div className="relative mx-auto mt-10 w-full max-w-2xl">
          <div className="relative flex h-5 items-center">
            {/* White Track Line */}
            <div className="h-[3px] w-full rounded-full bg-white" />

            {/* White Handle Dot */}
            <div
              className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md transition-[left] duration-75"
              style={{ left: `${sliderValue}%` }}
            />

            {/* Accessible Range Input */}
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
    </section>
  );
};
