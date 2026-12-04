'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    location: 'New York',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    text: 'Absolutely incredible experience! The team at Torisom organized everything perfectly. From airport pickups to hotel stays, every detail was handled with care.',
  },
  {
    id: 2,
    name: 'John K.',
    location: 'London',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    text: 'What a great travel service! The local experts knew exactly where to take us. We discovered hidden gems that most tourists never see.',
  },
  {
    id: 3,
    name: 'Priya R.',
    location: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    rating: 5,
    text: 'Torisom made our honeymoon truly special. Every destination was breathtaking and the guides were professional and friendly throughout.',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} width="14" height="14" viewBox="0 0 24 24"
          fill={star <= rating ? '#FF4A1C' : '#E5E7EB'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function AboutTestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="w-full bg-gray-50 py-14 md:py-20">
      <div className="max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF4A1C] mb-2">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Memorable journeys shared<br className="hidden sm:block" /> by our travelers
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              onClick={() => setActiveIdx(i)}
              className={`bg-white rounded-2xl p-6 border cursor-pointer transition-all duration-200 ${
                activeIdx === i
                  ? 'border-[#FF4A1C] shadow-lg'
                  : 'border-gray-100 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Stars */}
              <StarRating rating={t.rating} />

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-6">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                activeIdx === i ? 'bg-[#FF4A1C] w-6' : 'bg-gray-300'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
