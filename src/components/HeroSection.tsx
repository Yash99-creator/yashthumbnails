import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, MousePointer2 } from 'lucide-react';

// Exact 12 Hero Thumbnails: 1-6 Left Wall, 7-12 Right Wall
const LEFT_COL_1 = [
  { src: '/images/thumbnails/Picsart_25-03-12_15-54-29-351.jpg', alt: 'Hero thumbnail 1' },
  { src: '/images/thumbnails/Picsart_25-03-11_16-25-03-473.jpg', alt: 'Hero thumbnail 2' },
  { src: '/images/thumbnails/2 sucessful ecom. 1.jpg', alt: 'Hero thumbnail 3' },
];

const LEFT_COL_2 = [
  { src: '/images/thumbnails/quit sissy 4.jpg', alt: 'Hero thumbnail 4' },
  { src: '/images/thumbnails/Picsart_25-03-12_00-43-39-394.jpg', alt: 'Hero thumbnail 5' },
  { src: '/images/thumbnails/the party is over 1.jpg', alt: 'Hero thumbnail 6' },
];

const RIGHT_COL_1 = [
  { src: '/images/thumbnails/Billionaire Trapped 1.jpg', alt: 'Hero thumbnail 7' },
  { src: '/images/thumbnails/boys and summer 2.jpg', alt: 'Hero thumbnail 8' },
  { src: '/images/thumbnails/ishan Sharma 2.jpg', alt: 'Hero thumbnail 9' },
];

const RIGHT_COL_2 = [
  { src: '/images/thumbnails/Indians and monsoon.jpg', alt: 'Hero thumbnail 10' },
  { src: '/images/thumbnails/winning products.jpg', alt: 'Hero thumbnail 11' },
  { src: '/images/thumbnails/your mind 1.jpg', alt: 'Hero thumbnail 12' },
];

const MOBILE_11_THUMBS = [
  ...LEFT_COL_1,
  ...LEFT_COL_2,
  ...RIGHT_COL_1,
  RIGHT_COL_2[0],
  RIGHT_COL_2[1],
];

const ThumbnailImageCard: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className = '',
}) => (
  <div
    className={`relative aspect-video w-full overflow-hidden rounded-lg border border-white/15 bg-[#0E2442] shadow-[0_14px_35px_rgba(0,0,0,0.45)] ${className}`}
  >
    <img
      src={src}
      alt={alt}
      width={1280}
      height={720}
      loading="eager"
      decoding="async"
      className="h-full w-full object-cover"
    />
    <div className="pointer-events-none absolute inset-0 rounded-lg shadow-[inset_0_0_20px_rgba(0,0,0,0.45)]" />
  </div>
);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  // Left 3D Thumbnail Wall: base rotateY(24deg) + mouse & scroll depth
  const leftRotateY = useTransform(smoothMouseX, [-1, 1], [20, 29]);
  const leftRotateX = useTransform(smoothMouseY, [-1, 1], [4.5, -4.5]);
  const leftX = useTransform(smoothMouseX, [-1, 1], [-14, 14]);
  const leftMouseY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);
  const leftScrollY = useTransform(smoothScroll, [0, 1], [0, -70]);
  const leftCombinedY = useTransform([leftMouseY, leftScrollY], ([my, sy]: number[]) => my + sy);
  const leftScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);

  // Right 3D Thumbnail Wall: base rotateY(-24deg) + mouse & scroll depth
  const rightRotateY = useTransform(smoothMouseX, [-1, 1], [-29, -20]);
  const rightRotateX = useTransform(smoothMouseY, [-1, 1], [4.5, -4.5]);
  const rightX = useTransform(smoothMouseX, [-1, 1], [-14, 14]);
  const rightMouseY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);
  const rightScrollY = useTransform(smoothScroll, [0, 1], [0, -70]);
  const rightCombinedY = useTransform([rightMouseY, rightScrollY], ([my, sy]: number[]) => my + sy);
  const rightScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);

  // Headline & Scroll Down: gentle opposite parallax + scroll depth retreat
  const titleX = useTransform(smoothMouseX, [-1, 1], [10, -10]);
  const titleMouseY = useTransform(smoothMouseY, [-1, 1], [8, -8]);
  const titleScrollY = useTransform(smoothScroll, [0, 1], [0, 65]);
  const titleCombinedY = useTransform([titleMouseY, titleScrollY], ([my, sy]: number[]) => my + sy);
  const titleOpacity = useTransform(smoothScroll, [0, 0.75], [1, 0.2]);

  // Center Desk Cutout: foreground parallax + scroll depth
  const deskX = useTransform(smoothMouseX, [-1, 1], [-16, 16]);
  const deskMouseY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);
  const deskScrollY = useTransform(smoothScroll, [0, 1], [0, -35]);
  const deskCombinedY = useTransform([deskMouseY, deskScrollY], ([my, sy]: number[]) => my + sy);
  const deskScale = useTransform(smoothScroll, [0, 1], [1, 1.05]);

  // Floating @yashstudio pill extra nudge
  const pillX = useTransform(smoothMouseX, [-1, 1], [-8, 8]);
  const pillY = useTransform(smoothMouseY, [-1, 1], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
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

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      className="relative flex w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_center,_#254973_0%,_#193352_100%)] md:min-h-[720px] md:pt-24 pb-0"
    >
      {/* ================= DESKTOP HERO (md+) ================= */}
      {/* Left 2x3 3D Perspective Thumbnail Wall */}
      <motion.div
        style={
          prefersReduced
            ? { transform: 'perspective(1200px) rotateY(24deg)', transformOrigin: 'left center' }
            : {
                perspective: 1200,
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
                rotateY: leftRotateY,
                rotateX: leftRotateX,
                x: leftX,
                y: leftCombinedY,
                scale: leftScale,
              }
        }
        className="hidden md:grid md:absolute md:top-[14%] md:left-0 md:z-10 w-[32%] lg:w-[34%] xl:w-[35%] grid-cols-2 gap-3 transform-gpu will-change-transform"
      >
        <div className="flex flex-col gap-3">
          {LEFT_COL_1.map((item) => (
            <ThumbnailImageCard key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
        <div className="flex flex-col gap-3 pt-6">
          {LEFT_COL_2.map((item) => (
            <ThumbnailImageCard key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
      </motion.div>

      {/* Right 2x3 3D Perspective Thumbnail Wall */}
      <motion.div
        style={
          prefersReduced
            ? { transform: 'perspective(1200px) rotateY(-24deg)', transformOrigin: 'right center' }
            : {
                perspective: 1200,
                transformStyle: 'preserve-3d',
                transformOrigin: 'right center',
                rotateY: rightRotateY,
                rotateX: rightRotateX,
                x: rightX,
                y: rightCombinedY,
                scale: rightScale,
              }
        }
        className="hidden md:grid md:absolute md:top-[14%] md:right-0 md:z-10 w-[32%] lg:w-[34%] xl:w-[35%] grid-cols-2 gap-3 transform-gpu will-change-transform"
      >
        <div className="flex flex-col gap-3 pt-6">
          {RIGHT_COL_1.map((item) => (
            <ThumbnailImageCard key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {RIGHT_COL_2.map((item) => (
            <ThumbnailImageCard key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
      </motion.div>

      {/* Desktop Center Headline + Scroll Down */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                x: titleX,
                y: titleCombinedY,
                opacity: titleOpacity,
              }
        }
        className="hidden md:block relative z-20 mx-auto max-w-3xl px-4 pt-6 text-center sm:px-6 will-change-transform"
      >
        <h1 className="font-display text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Thumbnail Strategy
          <span className="block">
            that <span className="text-[#3FA9F5]">works.</span>
          </span>
        </h1>

        <a
          href="#about-intro"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/90 transition hover:text-white"
        >
          <span>Scroll Down</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/60">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </motion.div>

      {/* Desktop Center Desk Cutout Image Slot + Floating @yashstudio Cursor Pill */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                x: deskX,
                y: deskCombinedY,
                scale: deskScale,
              }
        }
        className="hidden md:block relative z-20 mx-auto mt-4 w-fit max-w-full px-4 will-change-transform"
      >
        <div className="relative mx-auto w-fit">
          <img
            src="/images/desk-cutout.png"
            alt="Yash Verma at editing desk"
            width={540}
            height={420}
            loading="eager"
            decoding="async"
            className="w-[420px] md:w-[540px] h-auto object-contain mx-auto relative z-20 -mt-4"
          />

          <motion.div
            style={prefersReduced ? undefined : { x: pillX, y: pillY }}
            animate={prefersReduced ? undefined : { translateY: [0, -6, 0] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="pointer-events-none absolute top-[28%] right-[14%] z-30 flex flex-col items-start"
          >
            <MousePointer2 className="h-5 w-5 -rotate-12 fill-[#3FA9F5] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]" />
            <span className="ml-3 -mt-0.5 rounded-full bg-gradient-to-r from-[#3FA9F5] to-[#1D7EDB] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-lg">
              @yashstudio
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* ================= MOBILE HERO (< 768px / md:hidden) ================= */}
      <div className="md:hidden flex flex-col w-full pt-8">
        <div className="px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-white">
            Thumbnail Strategy
            <span className="block">
              that <span className="text-[#69B3F9]">works.</span>
            </span>
          </h1>
        </div>

        {/* Mobile 4-Row Flat Staggered Thumbnail Collage (First 11 Hero Thumbnails) */}
        <div className="mt-6 w-full">
          {/* Row 1 */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="w-[22%] aspect-square overflow-hidden rounded-r-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[0].src}
                alt={MOBILE_11_THUMBS[0].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="w-[50%] aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[1].src}
                alt={MOBILE_11_THUMBS[1].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="w-[22%] aspect-square overflow-hidden rounded-l-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[2].src}
                alt={MOBILE_11_THUMBS[2].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="mt-3 flex items-center justify-between gap-2.5">
            <div className="w-[27%] aspect-video overflow-hidden rounded-r-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[3].src}
                alt={MOBILE_11_THUMBS[3].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="w-[42%] aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[4].src}
                alt={MOBILE_11_THUMBS[4].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="w-[27%] aspect-video overflow-hidden rounded-l-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[5].src}
                alt={MOBILE_11_THUMBS[5].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="mt-3 grid grid-cols-3 gap-2.5 px-3">
            <div className="aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[6].src}
                alt={MOBILE_11_THUMBS[6].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[7].src}
                alt={MOBILE_11_THUMBS[7].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
              <img
                src={MOBILE_11_THUMBS[8].src}
                alt={MOBILE_11_THUMBS[8].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Row 4 + Bottom Desk Cutout */}
          <div className="relative mt-6">
            <div className="pointer-events-none relative z-10 flex items-center justify-between px-4">
              <div className="w-[28%] aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
                <img
                  src={MOBILE_11_THUMBS[9].src}
                  alt={MOBILE_11_THUMBS[9].alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="w-[28%] aspect-video overflow-hidden rounded-lg shadow-lg bg-[#0E2442]">
                <img
                  src={MOBILE_11_THUMBS[10].src}
                  alt={MOBILE_11_THUMBS[10].alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="relative mx-auto w-[92%] max-w-[400px] -mt-4 z-20">
              <img
                src="/images/desk-cutout.png"
                alt="Yash Verma at editing desk"
                width={400}
                height={310}
                loading="eager"
                decoding="async"
                className="block h-auto w-full object-contain"
              />

              <div className="pointer-events-none absolute top-[14%] right-[4%] z-30 flex flex-col items-start">
                <MousePointer2 className="h-4 w-4 -rotate-12 fill-[#3898EC] text-white drop-shadow" />
                <span className="ml-2.5 -mt-0.5 rounded-md bg-[#3898EC] px-3 py-1 text-xs font-semibold text-white shadow-md">
                  @yashstudio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
