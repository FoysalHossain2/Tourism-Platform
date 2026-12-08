'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { MapPlace } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const BACKEND_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');
const FALLBACK_IMAGE = '/travel/island.jpg';

export function resolveImageUrl(url?: string): string {
  if (!url) return FALLBACK_IMAGE;
  if (url.startsWith('/temp/') || url.startsWith('/uploads/')) return `${BACKEND_ORIGIN}${url}`;
  return url;
}

const titleCase = (value?: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : '';

const formatReviews = (count: number) =>
  count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(count);

/* ---------- icons ---------- */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
);

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" {...stroke} fill={filled ? 'currentColor' : 'none'} aria-hidden>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  </svg>
);

const ChevronIcon = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...stroke} strokeWidth={2.4} aria-hidden>
    <path d={dir === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
  </svg>
);

const PinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" {...stroke} aria-hidden>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" {...stroke} aria-hidden>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" {...stroke} strokeWidth={2.2} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ---------- card ---------- */

interface PlaceCardProps {
  place: MapPlace;
  isActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

/** Destination card: photo carousel on top, story + price + call to action below. */
export default function PlaceCard({ place, isActive, onHoverStart, onHoverEnd }: PlaceCardProps) {
  const photos = useMemo(() => {
    const urls = [place.image, ...(place.images?.map((i) => i.url) ?? [])]
      .filter((url): url is string => Boolean(url))
      .map(resolveImageUrl);
    const unique = Array.from(new Set(urls)).slice(0, 7);
    return unique.length ? unique : [resolveImageUrl()];
  }, [place]);

  const [slide, setSlide] = useState(0);
  const [saved, setSaved] = useState(false);

  const total = photos.length;
  const active = Math.min(slide, total - 1);
  const hasCarousel = total > 1;

  const regionLabel = place.region || place.division || place.country;
  const rating = place.rating ?? 4.8;
  const reviews = place.reviewCount ?? 0;
  const category = titleCase(place.category);
  const href = `/destinations/${place.slug || place._id}`;
  const badge = rating >= 4.8 ? 'Top rated' : place.days ? `${place.days} day escape` : "Editor's pick";

  const step = (e: React.MouseEvent<HTMLButtonElement>, dir: number) => {
    e.preventDefault();
    e.stopPropagation();
    setSlide((value) => (value + dir + total) % total);
  };

  return (
    <article
      id={place.slug}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border bg-white transition-[transform,box-shadow,border-color] duration-[450ms] ease-out ${
        isActive
          ? 'border-[#FF4A1C]/45 shadow-[0_26px_56px_-28px_rgba(255,74,28,0.55)]'
          : 'border-[#ECECEC] shadow-[0_2px_10px_rgba(17,24,39,0.05)]'
      } hover:-translate-y-1.5 hover:border-[#F6DCD4] hover:shadow-[0_28px_60px_-26px_rgba(17,24,39,0.45)]`}
    >
      {/* media */}
      <div className="relative m-2.5 overflow-hidden rounded-[16px] bg-neutral-100">
        <div className="relative aspect-[16/11] w-full">
          {photos.map((src, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`${place.name} photo ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[700ms] ease-out group-hover:scale-[1.06] ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* soft vignette so the pills stay readable on bright photos */}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25" />

          {/* whole photo opens the destination; controls sit above it */}
          <Link href={href} aria-label={`View ${place.name}`} className="absolute inset-0 z-10" />

          {/* tags */}
          <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
            {category && (
              <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#111827] backdrop-blur-md">
                {category}
              </span>
            )}
            <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#111827] backdrop-blur-md">
              {place.country}
            </span>
          </div>

          {/* rating */}
          <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#111827] backdrop-blur-md">
            <span className="text-[#F59E0B]">
              <StarIcon />
            </span>
            {rating.toFixed(1)}
          </span>

          {/* carousel arrows */}
          {hasCarousel && (
            <>
              <button
                type="button"
                onClick={(e) => step(e, -1)}
                aria-label="Previous photo"
                className="absolute left-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#111827] opacity-0 shadow-md backdrop-blur transition-all duration-300 hover:bg-white focus-visible:opacity-100 group-hover:opacity-100"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                onClick={(e) => step(e, 1)}
                aria-label="Next photo"
                className="absolute right-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#111827] opacity-0 shadow-md backdrop-blur transition-all duration-300 hover:bg-white focus-visible:opacity-100 group-hover:opacity-100"
              >
                <ChevronIcon dir="right" />
              </button>
            </>
          )}

          {/* wishlist */}
          <button
            type="button"
            onClick={() => setSaved((value) => !value)}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={saved}
            className={`absolute bottom-3 right-3 z-20 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow-md backdrop-blur transition-colors duration-300 hover:bg-white ${
              saved ? 'text-[#FF4A1C]' : 'text-[#4B5563]'
            }`}
          >
            <HeartIcon filled={saved} />
          </button>

          {/* carousel dots */}
          {hasCarousel && (
            <div
              className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1.5 backdrop-blur-sm"
              aria-hidden
            >
              {photos.map((src, i) => (
                <span
                  key={`${src}-dot-${i}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-[#111827]">
            <Link href={href} className="transition-colors duration-200 hover:text-[#FF4A1C]">
              {place.name}
            </Link>
          </h3>
          <span className="mt-0.5 shrink-0 whitespace-nowrap rounded-full border border-[#E7E7EA] px-2.5 py-1 text-[11px] font-medium text-[#4B5563]">
            {badge}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 min-h-[38px] text-[13px] leading-relaxed text-[#6B7280]">
          {place.shortBio ||
            place.description ||
            `Discover ${place.name} in ${regionLabel} — scenic views, local culture and unforgettable moments.`}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] font-medium text-[#4B5563]">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#FF4A1C]">
              <PinIcon />
            </span>
            {regionLabel}
          </span>
          {place.days ? (
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon />
              {place.days} days
            </span>
          ) : null}
          {reviews > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#F59E0B]">
                <StarIcon />
              </span>
              {formatReviews(reviews)} reviews
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F2F2F4] pt-3">
          <p className="text-[12.5px] text-[#6B7280]">
            {place.price ? (
              <>
                from <span className="text-[17px] font-bold text-[#111827]">${place.price}</span>{' '}
                <span className="text-[12px]">/ person</span>
              </>
            ) : (
              'Price on request'
            )}
          </p>
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-[12.5px] font-semibold text-white transition-all duration-300 hover:gap-2.5 hover:bg-[#FF4A1C]"
          >
            View details
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
