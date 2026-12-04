'use client';

import Image from 'next/image';
import thumb from '../../../public/images/thumb.webp';

const avatars = [
  '/images/avatar-1.jpg',
  '/images/avatar-2.jpg',
  '/images/avatar-3.jpg',
];

const border = 'border-[#e6e6e6]';

function AwardIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true" className="shrink-0">
      <g stroke="#0b1b1a" strokeWidth="2.2" strokeLinecap="round">
        <path d="M14 42C6 36 4 26 8 16" />
        <path d="M8 16l-3 2M9 22l-4 1M10 28l-4 2M13 34l-4 3M17 39l-3 3M10 12l-1-3" />
        <path d="M38 42c8-6 10-16 6-26" />
        <path d="M44 16l3 2M43 22l4 1M42 28l4 2M39 34l4 3M35 39l3 3M42 12l1-3" />
      </g>
      <circle cx="26" cy="27" r="13" fill="#0b1b1a" />
      <path d="M26 19l2.4 5 5.4.6-4 3.7 1.1 5.4L26 31l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z" fill="#fff" />
    </svg>
  );
}

function SuitcaseIcon() {
  return (
    <svg width="44" height="48" viewBox="0 0 44 48" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M16 10V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4" stroke="#0b1b1a" strokeWidth="2.6" />
      <rect x="7" y="10" width="28" height="30" rx="5" fill="#0b1b1a" />
      <rect x="12" y="14" width="3.5" height="22" rx="1.7" fill="#fff" />
      <rect x="20" y="14" width="3.5" height="22" rx="1.7" fill="#fff" />
      <rect x="28" y="14" width="3.5" height="22" rx="1.7" fill="#fff" />
      <path d="M3 33c4 9 18 12 32 6" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M3 33c4 9 18 12 32 6" stroke="#0b1b1a" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="#ff4a1c" aria-hidden="true">
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7z" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ArrowDownRight() {
  return (
    <svg
      width="9" height="9" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 8v10H8" />
    </svg>
  );
}

export default function AboutIntroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-12 text-[#0b1b1a] sm:py-[60px] md:pt-[90px]">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-x-14 xl:grid-cols-[700px_1fr] xl:gap-x-[117px]">

        {/* ── LEFT: watercolour temple image ── */}
        <div className="relative mx-auto w-full max-w-[700px]">
          <Image
            src="/images/dest-temple.jpg"
            alt="Colourful Hindu temple in front of a limestone cliff"
            width={704}
            height={735}
            priority
            className="block h-auto w-full"
            style={{
              maskImage:
                'radial-gradient(ellipse 82% 86% at 50% 50%, black 48%, transparent 72%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 82% 86% at 50% 50%, black 48%, transparent 72%)',
            }}
          />

          {/* ── Floating review card ── */}
          <div className="absolute bottom-10 left-0 w-[82%] rounded-lg bg-[#555]/70 p-[18px] text-white backdrop-blur-[2px] sm:bottom-[86px] sm:w-[338px] sm:p-6 sm:pb-5">
            <p className="mb-[22px] text-base font-medium leading-[23px] tracking-[-0.01em] sm:text-xl sm:leading-7">
              "Traveling with this agency was truly life changing. Every detail was
              perfectly organized from flights."
            </p>
            <div className="flex items-center gap-2.5">
              {/* Avatar stack */}
              <div className="flex">
                {avatars.map((src, i) => (
                  <div
                    key={src}
                    className="relative -ml-3.5 h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-neutral-300 first:ml-0"
                    style={{ zIndex: 3 - i }}
                  >
                    <Image src={src} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
              {/* Rating */}
              <span className="text-[32px] font-semibold leading-none tracking-[-0.02em] sm:text-[40px]">
                4.8
              </span>
              <div className="flex flex-col gap-[3px]">
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-[3px] whitespace-nowrap text-[10px] font-bold uppercase underline underline-offset-2"
                >
                  Based on 204 reviews <ArrowDownRight />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: text content ── */}
        <div className="relative max-w-[680px] pb-10">
          {/* Eyebrow */}
          <span className="inline-block rounded-full border border-[#f1e6e3] bg-white px-4 py-1.5 text-sm font-semibold leading-[18px] text-[#ff4a1c]">
            POPULAR DESTINATION
          </span>

          {/* Heading */}
          <h2 className="mb-[18px] mt-2 text-[40px] font-semibold leading-[42px] tracking-[-0.02em] md:text-[54px] md:leading-[52px]">
            incredible travel places
            <br className="hidden md:block" /> across the globe.
          </h2>

          {/* Description */}
          <p className="mb-[34px] max-w-[670px] text-base leading-[25.5px] text-[#5b5668]">
            Since our journey began, we've inspired countless travellers to explore
            breath-taking destinations, creating unforgettable memories across the
            globe — and we continue. Since our journey began, we've inspired
            countless travelers to explore.
          </p>

          {/* Feature grid */}
          <div className={`grid w-full grid-cols-1 border-y sm:w-[573px] sm:grid-cols-2 ${border}`}>
            <div className="flex items-center gap-3.5 py-[30px] text-xl font-medium leading-7 sm:pr-6">
              <AwardIcon />
              <span>
                Award Winning<br />Travel Agency
              </span>
            </div>
            <div className={`flex items-center gap-3.5 border-t py-[30px] text-xl font-medium leading-7 sm:border-l sm:border-t-0 sm:pl-11 ${border}`}>
              <SuitcaseIcon />
              <span>
                Professional &amp;<br />Certified
              </span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#book"
            className="mt-[50px] inline-flex items-center gap-2 rounded-full bg-[#ff4a1c] px-[23px] py-[15px] text-base font-semibold leading-5 text-white transition-colors hover:bg-[#e83b0f] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#0b1b1a] focus-visible:ring-offset-[3px]"
          >
            Book Now! <ArrowRight />
          </a>

          {/* Palm island decoration – place /public/images/shape.webp to show */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/shape.webp"
            alt=""
            aria-hidden="true"
            width={270}
            height={230}
            className="pointer-events-none absolute -right-[60px] bottom-[-10px] hidden h-auto w-[200px] lg:block xl:-right-[290px] xl:w-[270px]"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        </div>

      </div>
    </section>
  );
}
