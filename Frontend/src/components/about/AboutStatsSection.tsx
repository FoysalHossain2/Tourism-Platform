'use client';

import React from 'react';

const stats = [
  {
    value: '45k+',
    label: 'Happy travelers',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="9" cy="7" r="4" stroke="#FF4A1C" strokeWidth="2"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    value: '235+',
    label: 'Tour packages',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="7" width="20" height="14" rx="2" stroke="#FF4A1C" strokeWidth="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="#FF4A1C" strokeWidth="2"/>
        <line x1="12" y1="12" x2="12" y2="16" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round"/>
        <line x1="10" y1="14" x2="14" y2="14" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    value: '99%',
    label: 'Satisfaction rate',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round"/>
        <polyline points="22 4 12 14.01 9 11.01" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    value: '150+',
    label: 'Award winning',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="6" stroke="#FF4A1C" strokeWidth="2"/>
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="#FF4A1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function AboutStatsSection() {
  return (
    <section className="w-full bg-white py-10 md:py-14 border-t border-b border-gray-100">
      <div className="max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start gap-2">
              <div className="mb-1">{stat.icon}</div>
              <span className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-none">
                {stat.value}
              </span>
              <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
