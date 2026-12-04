'use client';

import Link from 'next/link';
import type { MapPlace } from './types';

function formatReviews(count?: number): string {
  if (!count) return '0 reviews';
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k reviews`;
  return `${count} reviews`;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const BACKEND_ORIGIN = API_URL.replace(/\/api\/v1\/?$/, '');

export default function PlaceHoverCard({ place }: { place: MapPlace }) {
  const rawImg =
    place.image ||
    place.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80';
  const imgUrl = rawImg.startsWith('/temp/') || rawImg.startsWith('/uploads/') ? `${BACKEND_ORIGIN}${rawImg}` : rawImg;
  const regionLabel = place.region || place.division || '';
  const rating = (place.rating ?? 4.8).toFixed(1);

  return (
    <div
      className="flex w-[270px] items-center gap-3 rounded-[10px] border border-gray-200 bg-white p-2.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgUrl}
        alt={place.name}
        className="h-[68px] w-[76px] shrink-0 rounded-[8px] object-cover"
      />
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-[14px] font-semibold text-gray-900">
          {place.name}
        </h4>
        <p className="truncate text-[12px] text-gray-500">
          {place.address || [regionLabel, place.country].filter(Boolean).join(', ')}
        </p>
        <div className="mt-1 flex items-center gap-1 text-[12px]">
          <span className="text-[#F59E0B]">★</span>
          <span className="font-semibold text-gray-900">{rating}</span>
          <span className="text-gray-500">({formatReviews(place.reviewCount)})</span>
        </div>
        <Link
          href={`/destinations/${place.slug || place._id}`}
          className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-[#F4491E] hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
