'use client';

import Image from 'next/image';

type Slide = { src: string; alt: string; place: string; country: string; tag: string };

const ROW_ONE: Slide[] = [
  {
    src: '/travel/island.jpg',
    alt: 'Turquoise waves washing a white sand beach at sunset',
    place: 'Golden Hour Lagoon',
    country: 'Maldives',
    tag: 'Island escape',
  },
  {
    src: '/travel/palace.jpg',
    alt: 'Wooden boat floating on Lago di Braies in the Dolomites',
    place: 'Lago di Braies',
    country: 'Italy',
    tag: 'Alpine lake',
  },
  {
    src: '/travel/beach.jpg',
    alt: 'Palm trees and a thatched hut on a tropical white beach',
    place: 'Palm Cove',
    country: 'Brazil',
    tag: 'Sunny coast',
  },
  {
    src: '/images/dest-positano.jpg',
    alt: 'Colourful cliffside houses above the sea in Positano',
    place: 'Positano',
    country: 'Italy',
    tag: 'Amalfi coast',
  },
];

const ROW_TWO: Slide[] = [
  {
    src: '/travel/lake-park.jpg',
    alt: 'Yosemite valley canyon wrapped in dusk haze',
    place: 'Yosemite Valley',
    country: 'United States',
    tag: 'National park',
  },
  {
    src: '/travel/river.jpg',
    alt: 'Green rolling highlands under soft afternoon light',
    place: 'Green Highlands',
    country: 'Kyrgyzstan',
    tag: 'Highlands',
  },
  {
    src: '/travel/red-bridge.jpg',
    alt: 'Snow capped mountain range across a forested valley',
    place: 'Denali Valley',
    country: 'Alaska',
    tag: 'Wild frontier',
  },
  {
    src: '/travel/wooden-bridge.jpg',
    alt: 'Whitewashed stairs leading down to the Aegean sea',
    place: 'Oia',
    country: 'Greece',
    tag: 'Cyclades',
  },
];

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function Card({ slide, decorative = false }: { slide: Slide; decorative?: boolean }) {
  return (
    <article
      aria-hidden={decorative || undefined}
      className="group/card relative mr-3 h-[288px] w-[272px] shrink-0 overflow-hidden rounded-[22px] bg-neutral-200 ring-1 ring-black/5 transition-[transform,box-shadow] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_54px_-24px_rgba(17,24,39,0.55)] sm:mr-6 sm:h-[420px] sm:w-[420px] sm:rounded-[26px]"
    >
      <Image
        src={slide.src}
        alt={decorative ? '' : slide.alt}
        fill
        sizes="(min-width: 640px) 420px, 272px"
        draggable={false}
        className="object-cover transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.07] group-hover/card:saturate-[1.06] group-hover/card:brightness-[1.03]"
      />

      {/* legibility gradient */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover/card:opacity-100" />

      {/* category pill slides in from the top */}
      <span className="pointer-events-none absolute left-4 top-4 -translate-y-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white opacity-0 ring-1 ring-white/30 backdrop-blur-md transition-all duration-[500ms] ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100 sm:left-5 sm:top-5 sm:text-[11px]">
        {slide.tag}
      </span>

      {/* caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6">
        <div className="translate-y-1.5 transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-y-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70 sm:text-[11px]">
            {slide.country}
          </p>
          <div className="mt-1.5 flex items-end justify-between gap-4">
            <h3 className="text-[17px] font-semibold leading-tight tracking-tight text-white sm:text-[24px]">
              {slide.place}
            </h3>
            <span className="grid h-9 w-9 shrink-0 -rotate-45 place-items-center rounded-full bg-white text-[#111827] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-[500ms] ease-out group-hover/card:rotate-0 group-hover/card:opacity-100">
              <ArrowIcon />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  slides,
  direction,
  duration,
}: {
  slides: Slide[];
  direction: 'left' | 'right';
  duration: number;
}) {
  // Four copies keep the -50% loop perfectly seamless at any viewport width
  const loop = [...slides, ...slides, ...slides, ...slides];

  return (
    <div className="group/row relative w-full overflow-hidden py-2 sm:py-3">
      <div
        className={`flex w-max will-change-transform group-hover/row:[animation-play-state:paused] motion-reduce:animate-none ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((slide, i) => (
          <Card key={`${slide.src}-${i}`} slide={slide} decorative={i >= slides.length} />
        ))}
      </div>
    </div>
  );
}

export default function TravelMarquee() {
  return (
    <section aria-label="Featured destinations" className="relative w-full overflow-hidden bg-white py-4 sm:py-6">
      <div className="flex flex-col gap-4 sm:gap-6">
        <MarqueeRow slides={ROW_ONE} direction="left" duration={70} />
        <MarqueeRow slides={ROW_TWO} direction="right" duration={78} />
      </div>

      {/* soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white via-white/60 to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white via-white/60 to-transparent sm:w-20" />
    </section>
  );
}
