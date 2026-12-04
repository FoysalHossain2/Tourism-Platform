'use client';

import React from 'react';
import Image from 'next/image';

const team = [
  {
    name: 'Alex Morgan',
    role: 'Lead Guide',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'William Scott',
    role: 'Travel Expert',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Sophia Bennett',
    role: 'Tour Coordinator',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Jordan Harper',
    role: 'Adventure Guide',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80',
  },
];

export default function AboutTeamSection() {
  return (
    <section className="w-full max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10 py-14 md:py-20">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF4A1C] mb-2">
          Our team
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          Meet our travel experts
        </h2>
      </div>

      {/* Team grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
        {team.map((member, i) => (
          <div key={i} className="group flex flex-col items-center gap-3">
            <div className="relative w-full overflow-hidden rounded-2xl"
              style={{ aspectRatio: '3/4' }}>
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ objectFit: 'cover' }}
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-900 text-sm md:text-base">{member.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
