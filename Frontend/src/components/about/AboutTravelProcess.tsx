'use client';

import React from 'react';
import Image from 'next/image';

const steps = [
  {
    step: '01',
    title: 'Choose Destination',
    description: 'Browse our curated list of incredible destinations worldwide.',
    image: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?auto=format&fit=crop&w=400&q=80',
  },
  {
    step: '02',
    title: 'Pick Your Dates',
    description: 'Select flexible travel dates that work best for your schedule.',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80',
  },
  {
    step: '03',
    title: 'Explore',
    description: 'Set off on your adventure with our expert local guides.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400&q=80',
  },
  {
    step: '04',
    title: 'Enjoy',
    description: 'Create unforgettable memories and share your journey.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
  },
];

export default function AboutTravelProcess() {
  return (
    <section className="w-full max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10 py-14 md:py-20">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF4A1C] mb-2">
          How it works
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          For travel process
        </h2>
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col gap-4">
            {/* Image */}
            <div className="relative w-full rounded-2xl overflow-hidden shadow-sm"
              style={{ aspectRatio: '1/1' }}>
              <Image
                src={step.image}
                alt={step.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ objectFit: 'cover' }}
              />
              {/* Step number badge */}
              <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#FF4A1C] flex items-center justify-center">
                <span className="text-white text-xs font-bold">{step.step}</span>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-base mb-1">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
