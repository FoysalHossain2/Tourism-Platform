'use client';

import Image from 'next/image';

type Slide = { src: string; alt: string; title: string };

const ROW_ONE: Slide[] = [
  { src: '/travel/island.jpg',   alt: 'Longtail boat on calm green water',          title: 'Quiet waters'    },
  { src: '/travel/palace.jpg',   alt: 'White terraces and palms below a green hill', title: 'Garden terraces' },
  { src: '/travel/beach.jpg',    alt: 'Calm beach with palms and a moored boat',    title: 'Beach morning'   },
  { src: '/travel/river.jpg',    alt: 'Longtail boat on a river below limestone peaks', title: 'River bend'  },
];

const ROW_TWO: Slide[] = [
  { src: '/travel/red-bridge.jpg',    alt: 'Red wooden walkway leading to a green pavilion', title: 'Red boardwalk'   },
  { src: '/travel/lake-park.jpg',     alt: 'Lakeside park seen from above',                  title: 'Lakeside park'   },
  { src: '/travel/wooden-bridge.jpg', alt: 'Wooden bridge in a green park',                  title: 'Wooden bridge'   },
  { src: '/travel/beach.jpg',         alt: 'Calm beach with palms and a moored boat',        title: 'Beach morning'   },
];

function Card({ slide }: { slide: Slide }) {
  return (
    <div className="group/card relative mr-5 h-[276px] w-[280px] shrink-0 cursor-pointer overflow-hidden rounded-[20px] bg-neutral-200 transition-shadow duration-500 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] sm:mr-8 sm:h-[446px] sm:w-[452px] sm:rounded-[24px]">
      <Image
        src={slide.src}
        alt={slide.alt}
        fill
        sizes="(min-width: 640px) 452px, 280px"
        className="object-cover transition-[transform,filter] duration-[800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover/card:scale-110 group-hover/card:saturate-[1.12]"
        draggable={false}
      />

      {/* dark gradient + title revealed on hover */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 [@media(hover:none)]:opacity-100" />
      <span className="pointer-events-none absolute bottom-5 left-5 translate-y-3.5 text-base font-semibold text-white opacity-0 transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover/card:translate-y-0 group-hover/card:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        {slide.title}
      </span>
    </div>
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
  // Quadruple the slides so the loop is seamless at any screen width
  const loop = [...slides, ...slides, ...slides, ...slides];

  return (
    <div className="group relative w-full overflow-hidden">
      <div
        className={`flex w-max will-change-transform group-hover:[animation-play-state:paused] ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((slide, i) => (
          <Card key={`${slide.src}-${i}`} slide={slide} />
        ))}
      </div>
    </div>
  );
}

export default function TravelMarquee() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-1">
      <div className="flex flex-col gap-[30px]">
        {/* Row 1: scroll left */}
        <MarqueeRow slides={ROW_ONE} direction="left"  duration={60} />
        {/* Row 2: scroll right */}
        <MarqueeRow slides={ROW_TWO} direction="right" duration={60} />
      </div>

      {/* soft left-edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/90 to-transparent" />
      {/* soft right-edge fade */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/90 to-transparent" />
    </section>
  );
}
