export type WorkCategory =
  | 'E-Commerce & Business'
  | 'Comedy & Entertainment'
  | 'Live Streams & Gaming'
  | 'Documentary & Case Studies';

export interface WorkThumbnailItem {
  id: string;
  src: string;
  title: string;
  handle: string;
  views: string;
  category: WorkCategory;
  tagLabel: string;
  ctrNote: string;
}

export const PERIPHERAL_HERO_THUMBS = [
  {
    src: '/images/thumbnails/Picsart_25-03-12_15-54-29-351.jpg',
    alt: 'High-CTR Thumbnail Highlight 1',
    positionClass: 'top-16 -left-6 md:left-4 lg:left-10 -rotate-6 w-44 sm:w-56 md:w-64',
    depth: 18,
  },
  {
    src: '/images/thumbnails/2 sucessful ecom. 1.jpg',
    alt: 'E-Commerce Success Thumbnail',
    positionClass: 'top-20 -right-6 md:right-4 lg:right-10 rotate-6 w-44 sm:w-56 md:w-64',
    depth: -18,
  },
  {
    src: '/images/thumbnails/quit sissy 4.jpg',
    alt: 'Storytelling Hook Thumbnail',
    positionClass: 'bottom-6 -left-4 md:left-6 lg:left-14 rotate-3 w-44 sm:w-56 md:w-64',
    depth: 14,
  },
  {
    src: '/images/thumbnails/Billionaire Trapped 1.jpg',
    alt: 'Billionaire Trapped Thumbnail',
    positionClass: 'hidden md:block -bottom-8 left-1/2 -translate-x-1/2 -rotate-1 w-60 lg:w-72',
    depth: 10,
  },
  {
    src: '/images/thumbnails/ishan Sharma 2.jpg',
    alt: 'Creator Strategy Thumbnail',
    positionClass: 'bottom-6 -right-4 md:right-6 lg:right-14 -rotate-3 w-44 sm:w-56 md:w-64',
    depth: -14,
  },
];

export const CYCLING_HERO_PHRASES = [
  'stop the scroll',
  'grab attention',
  'get clicked',
  'stand out',
  "aren't copy-pasted",
];

export const WORK_CATEGORIES: ('All' | WorkCategory)[] = [
  'All',
  'E-Commerce & Business',
  'Comedy & Entertainment',
  'Live Streams & Gaming',
  'Documentary & Case Studies',
];

// Exact 26 remaining unique thumbnails categorized cleanly
export const WORK_THUMBNAILS: WorkThumbnailItem[] = [
  // E-Commerce & Business (13)
  {
    id: 'ecom-1',
    src: '/images/thumbnails/2 SUCCESSFUL entrepreneur 2.jpg',
    title: 'How 2 Successful Entrepreneurs Scaled From Zero',
    handle: '@nikhilecommerce',
    views: '420K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Dual-subject contrast & authority framing',
  },
  {
    id: 'comedy-1',
    src: '/images/thumbnails/hargharkikahani 5.jpg',
    title: 'Har Ghar Ki Kahani: Desis Will Relate',
    handle: '@yashedits',
    views: '740K+ Views',
    category: 'Comedy & Entertainment',
    tagLabel: 'Comedy',
    ctrNote: 'Multi-character reaction comedy',
  },
  {
    id: 'live-1',
    src: '/images/thumbnails/variation 1.jpg',
    title: 'Live Breakdown & Real-Time Challenge Stream',
    handle: '@yashedits',
    views: '250K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Live',
    ctrNote: 'High-energy live framing & bold contrast',
  },
  {
    id: 'ecom-2',
    src: '/images/thumbnails/trending products 2.jpg',
    title: 'Top Trending Products That Actually Sell',
    handle: '@nikhilecommerce',
    views: '540K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Split comparison hook for instant mobile read',
  },
  {
    id: 'doc-1',
    src: '/images/thumbnails/1000001924.jpg',
    title: 'Behind the Scenes of a 10M View Channel',
    handle: '@yashedits',
    views: '580K+ Views',
    category: 'Documentary & Case Studies',
    tagLabel: 'Case Study',
    ctrNote: 'Clean proof-based composition',
  },
  {
    id: 'ecom-3',
    src: '/images/thumbnails/day 12.jpg',
    title: 'Day 12: Scaling a Store Live With Real Numbers',
    handle: '@ecommeet',
    views: '195K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Challenge progression + metric proof',
  },
  {
    id: 'comedy-2',
    src: '/images/thumbnails/hostel Life final.jpg',
    title: 'Hostel Life Reality: Exam Night Edition',
    handle: '@yashedits',
    views: '1.5M+ Views',
    category: 'Comedy & Entertainment',
    tagLabel: 'Comedy',
    ctrNote: 'Instant relatable storytelling hook',
  },
  {
    id: 'live-2',
    src: '/images/thumbnails/live 4.jpg',
    title: 'Late Night Ranked Grind & Viewer Matches',
    handle: '@yashedits',
    views: '185K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Live',
    ctrNote: 'Neon stream glow & crisp player cutout',
  },
  {
    id: 'doc-2',
    src: '/images/thumbnails/thumb2.png',
    title: 'Why Most Creators Fail Before Video #20',
    handle: '@yashstudio',
    views: '710K+ Views',
    category: 'Documentary & Case Studies',
    tagLabel: 'Documentary',
    ctrNote: 'Sharp visual hook & contrast grading',
  },
  {
    id: 'ecom-4',
    src: '/images/thumbnails/reality check 2.jpg',
    title: 'E-Commerce Reality Check Nobody Talks About',
    handle: '@nikhilecommerce',
    views: '280K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Red/dark warning psychology',
  },
  {
    id: 'ecom-5',
    src: '/images/thumbnails/best category.jpg',
    title: 'Best Category to Start With Low Competition',
    handle: '@ecommeet',
    views: '215K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Clean 3-element hierarchy',
  },
  {
    id: 'ecom-6',
    src: '/images/thumbnails/prime day sales 3.jpg',
    title: 'Prime Day Sales Blueprint & Store Prep',
    handle: '@nikhilecommerce',
    views: '340K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Urgency badge + revenue hook',
  },
  {
    id: 'ecom-7',
    src: '/images/thumbnails/small investment..jpg',
    title: 'Starting With a Small Investment: Step-by-Step',
    handle: '@ecommeet',
    views: '460K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Relatable beginner entry hook',
  },
  {
    id: 'ecom-8',
    src: '/images/thumbnails/chinese products 3.jpg',
    title: 'Sourcing & Importing Products: Full Margin Test',
    handle: '@nikhilecommerce',
    views: '390K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Geographic curiosity + clear subject cutout',
  },
  {
    id: 'ecom-9',
    src: '/images/thumbnails/scam.jpg',
    title: 'Avoid This Dropshipping Scam Before Losing Money',
    handle: '@ecommeet',
    views: '610K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'High-stakes alert framing',
  },
  {
    id: 'ecom-10',
    src: '/images/thumbnails/business ideas.jpg',
    title: '5 High-Margin Business Ideas You Can Launch Now',
    handle: '@nikhilecommerce',
    views: '510K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Listicle clarity & bright focal rim light',
  },
  {
    id: 'ecom-11',
    src: '/images/thumbnails/keyword strategy.jpg',
    title: 'The Keyword Strategy That Tripled Organic Sales',
    handle: '@ecommeet',
    views: '175K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'Search-bar visual hook',
  },
  {
    id: 'ecom-12',
    src: '/images/thumbnails/Design - Graphic Design Portfolio Website in Black  White  Dark Classic Minimal Style.png',
    title: 'Minimal Brand & Creative Portfolio Architecture',
    handle: '@yashstudio',
    views: '140K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'Branding',
    ctrNote: 'Editorial monochrome authority',
  },
  {
    id: 'ecom-13',
    src: '/images/thumbnails/new GST 2.jpg',
    title: 'New GST Rules Explained for Online Sellers',
    handle: '@nikhilecommerce',
    views: '295K+ Views',
    category: 'E-Commerce & Business',
    tagLabel: 'E-Commerce',
    ctrNote: 'News urgency + crisp typography',
  },
  // Comedy & Entertainment (remaining)
  {
    id: 'comedy-3',
    src: '/images/thumbnails/summers with siblings.jpg',
    title: 'Summers With Siblings: Pure Nostalgia & Chaos',
    handle: '@yashedits',
    views: '620K+ Views',
    category: 'Comedy & Entertainment',
    tagLabel: 'Comedy',
    ctrNote: 'Nostalgic color grade + dynamic framing',
  },
  {
    id: 'comedy-4',
    src: '/images/thumbnails/Picsart_25-08-30_20-29-59-913.jpg',
    title: 'Unexpected Plot Twist Sketch Compilation',
    handle: '@yashstudio',
    views: '430K+ Views',
    category: 'Comedy & Entertainment',
    tagLabel: 'Entertainment',
    ctrNote: 'Punchy visual contrast',
  },
  {
    id: 'comedy-5',
    src: '/images/thumbnails/Babu and cricket.jpg',
    title: 'Gully Cricket Rules That Made No Sense',
    handle: '@yashedits',
    views: '880K+ Views',
    category: 'Comedy & Entertainment',
    tagLabel: 'Comedy',
    ctrNote: 'Action freeze-frame + vibrant sky pop',
  },
  // Live Streams & Gaming (remaining)
  {
    id: 'live-3',
    src: '/images/thumbnails/Picsart_25-09-03_01-19-52-513.jpg',
    title: 'Clutch 1v4 Highlight & Live Reaction',
    handle: '@yashstudio',
    views: '320K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Gaming',
    ctrNote: 'Dynamic motion blur & tension cue',
  },
  {
    id: 'live-4',
    src: '/images/thumbnails/live 2.jpg',
    title: 'Live Q&A + Channel Packaging Audit',
    handle: '@yashstudio',
    views: '160K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Live',
    ctrNote: 'Approachable creator spotlight',
  },
  {
    id: 'live-5',
    src: '/images/thumbnails/1000018948.jpg',
    title: 'Unscripted Stream Moments & Crazy Finishes',
    handle: '@yashedits',
    views: '275K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Gaming',
    ctrNote: 'High-contrast facecam reaction',
  },
  {
    id: 'live-6',
    src: '/images/thumbnails/1000011857.jpg',
    title: 'Tournament Finals: All or Nothing',
    handle: '@yashedits',
    views: '410K+ Views',
    category: 'Live Streams & Gaming',
    tagLabel: 'Live',
    ctrNote: 'Championship rim lighting',
  },
];

export const CASE_STUDIES = [
  {
    id: 'nikhil-case',
    title: 'nikhil ecommerce Case Study - How I helped them?',
    client: 'nikhil ecommerce',
    featuredImage: '/images/thumbnails/trending products 2.jpg',
    messages: [
      {
        sender: 'nikhil ecommerce',
        text: 'Bro this trending products thumbnail hit 9.4% CTR in the first 3 hours 🔥',
        time: '11:42 AM',
        isClient: true,
      },
      {
        sender: 'Yash Verma',
        text: 'Let’s go! Tightening the comparison split & simplifying the text really paid off on mobile.',
        time: '11:45 AM',
        isClient: false,
      },
      {
        sender: 'nikhil ecommerce',
        text: 'Subscribers literally commented on how clean the packaging looks now. Ready for Friday’s upload!',
        time: '11:47 AM',
        isClient: true,
      },
    ],
    summary:
      'Overhauled visual hierarchy across product-research and ecommerce breakdown uploads—replacing cluttered screenshots with high-contrast focal subjects, clear curiosity hooks, and mobile-first typography.',
    points: [
      'Consistent creator identity & recognizable color contrast across uploads',
      'Title + thumbnail alignment so the packaging completes the curiosity gap',
      'Fast iterative A/B variants for high-priority launches',
    ],
  },
  {
    id: 'ecommeet-case',
    title: 'ecommeet Case Study - How I helped them?',
    client: 'ecommeet',
    featuredImage: '/images/thumbnails/day 12.jpg',
    messages: [
      {
        sender: 'ecommeet',
        text: 'The Day 12 challenge thumbnail + edit pacing kept retention way above our channel average.',
        time: '04:15 PM',
        isClient: true,
      },
      {
        sender: 'Yash Verma',
        text: 'Awesome! Pairing the Day 12 milestone badge with a clean facial expression makes viewers want to follow the journey.',
        time: '04:18 PM',
        isClient: false,
      },
      {
        sender: 'ecommeet',
        text: '100%—sending over next week’s rough cut tonight.',
        time: '04:20 PM',
        isClient: true,
      },
    ],
    summary:
      'Partnered on recurring challenge-series packaging and creative edits—turning dense ecommerce strategies into punchy episodic visuals that drive binge-watching across the channel.',
    points: [
      'Episodic visual continuity that turns single clicks into series viewers',
      'Clear metric & challenge hooks legible even at 168px mobile feed width',
      'Coordinated thumbnail storytelling + creative edit pacing',
    ],
  },
];

export const PITCH_SLIDER_STAGES = [
  'Yeah, so I design thumbnails. The kind that makes people stop and actually click.',
  'If you need thumbnails that perform, you could DM me. No pressure. Totally up to you.',
  "Feel free to ignore this but if your thumbnails aren't doing their job, I might be worth a shot. I design with clarity, curiosity, and clicks in mind.",
  "I'm a fairly experienced thumbnail designer. I've worked across niches: from e-commerce and finance to comedy and documentaries. My goal is simple: make people stop and click.",
  "You've made it to the last slide. Impressive. Either way, you want thumbnails that perform. So book me before your competition does.",
  "Okay fine, you dragged it to 100%. That officially means we're meant to collaborate.",
];

export const WALL_OF_LOVE_COMMENTS = [
  {
    author: '@rohancreates',
    time: '2 days ago',
    comment: 'Give your thumbnail artist a raise. Clicked in 0.5 seconds.',
    likes: '1.4K',
    channel: 'On nikhil ecommerce',
  },
  {
    author: '@aayush_ecom',
    time: '5 days ago',
    comment: 'Masterstroke with the thumbnail bro 🔥',
    likes: '892',
    channel: 'On ecommeet',
  },
  {
    author: '@kartikvlogs',
    time: '1 week ago',
    comment: 'The thumbnail is too good and engaging too—watched the entire breakdown.',
    likes: '2.1K',
    channel: 'On Documentary Series',
  },
  {
    author: '@sneha_studio',
    time: '2 weeks ago',
    comment: 'Cleanest packaging in this niche right now. Zero clickbait, pure curiosity.',
    likes: '645',
    channel: 'On Yash Studio Showcase',
  },
  {
    author: '@devansh_plays',
    time: '3 weeks ago',
    comment: 'Bro the contrast & editing on this episode went crazy 💀🔥',
    likes: '1.1K',
    channel: 'On Live & Gaming',
  },
  {
    author: '@mehak_biz',
    time: '1 month ago',
    comment: 'Honestly clicked just because the thumbnail stood out from everything else in my feed.',
    likes: '970',
    channel: 'On E-Commerce Breakdown',
  },
];
