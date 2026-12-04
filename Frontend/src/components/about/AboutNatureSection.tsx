'use client';

import React from 'react';
import Image from 'next/image';

export default function AboutNatureSection() {
  return (
    <section className="w-full relative overflow-hidden" style={{ minHeight: 420 }}>
      {/* Background aerial nature image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1600&q=80"
          alt="Aerial nature view"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Light overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-24">
        {/* Play button / arrow icon center */}
        <div className="flex-1 flex items-center justify-center">
          <button
            aria-label="Play video"
            className="w-16 h-16 rounded-full bg-[#FF4A1C] flex items-center justify-center shadow-2xl hover:bg-[#E03D12] transition-colors group"
          >
            {/* Arrow forward / play icon */}
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="ml-1">
              <polygon points="6,4 20,12 6,20" fill="white"/>
            </svg>
          </button>
        </div>

        {/* Right text block */}
        <div className="flex-1 flex justify-end">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-7 max-w-sm shadow-xl">
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              We ensure every journey is safe, comfortable, and unforgettable. Our team of local experts provides personalized travel itineraries for all types of travelers.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-extrabold text-gray-900">98%</span>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FF4A1C">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-gray-500 font-medium">Client satisfaction rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
