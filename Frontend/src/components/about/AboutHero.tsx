'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: 320 }}>
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80"
          alt="About us hero background"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4"
        style={{ minHeight: 320, paddingTop: 100, paddingBottom: 60 }}>
        <h1 className="text-white font-bold tracking-tight leading-tight mb-2"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
          About us
        </h1>
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-white/80 text-sm font-medium">
          <Link href="/" className="hover:text-white transition-colors text-white/80">
            Home
          </Link>
          <span className="text-white/50">/</span>
          <span className="text-white">About</span>
        </nav>
      </div>
    </section>
  );
}
