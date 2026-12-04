'use client';

import React from 'react';

const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#FF4A1C" strokeWidth="1.5"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="#FF4A1C" strokeWidth="1.5"/>
        <path d="M2 12h20" stroke="#FF4A1C" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Tour Packages',
    description: 'Handcrafted tour packages for every budget and travel style.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="9,22 9,12 15,12 15,22" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Tour Packages',
    description: 'Premium stays from boutique hotels to beachside resorts.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="#FF4A1C" strokeWidth="1.5"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Cultural Experience',
    description: 'Immerse in authentic local traditions and cultural discovery.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.47 3.37 2 2 0 0 1 3.44 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.4a16 16 0 0 0 6.29 6.29l.78-.78a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="#FF4A1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Round the Clock',
    description: '24/7 customer support wherever you are in the world.',
  },
];

export default function AboutServicesRow() {
  return (
    <section className="w-full max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10 py-14 md:py-18">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-shadow"
          >
            <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center">
              {service.icon}
            </div>
            <h3 className="text-base font-bold text-gray-900">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
