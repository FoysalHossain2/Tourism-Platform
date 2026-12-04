'use client';

import Link from 'next/link';
import { FormEvent } from 'react';
import Logo from '@/components/common/Logo';

/* ---------- data ---------- */

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About us',  href: '/about'   },
      { label: 'Carrer',    href: '/career'  },
      { label: 'Blog',      href: '/blog'    },
      { label: 'Partner',   href: '/partner' },
    ],
  },
  {
    title: 'Useful Links',
    links: [
      { label: 'Privacy Policy',    href: '/privacy-policy' },
      { label: 'Terms & Conditions',href: '/terms'          },
      { label: 'Register',          href: '/register'       },
      { label: 'Stories',           href: '/stories'        },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Tour Packages',        href: '/tour-packages'      },
      { label: 'Travel Guides & Tips', href: '/travel-guides'      },
      { label: 'Local Experiences',    href: '/local-experiences'  },
      { label: 'Travel Insurance',     href: '/travel-insurance'   },
    ],
  },
];

const legalLinks = [
  { label: 'Terms of USA',        href: '/terms-usa'    },
  { label: 'Privacy and cookies', href: '/cookies'      },
  { label: 'How the site works',  href: '/how-it-works' },
];

/* ---------- icons ---------- */

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const socials = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <path d="M14 8h2.5V4.5H14a3.5 3.5 0 0 0-3.5 3.5v2H8v3.5h2.5V21H14v-7.5h2.5L17 10h-3V8z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M5.5 6.5c4 .5 9 3 13 11M3.5 12.5c5-1 10-.5 15 3M8.5 3.5c3 3 5 7 6 15" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
];

/* ---------- payment tiles ---------- */

const tile =
  'flex h-[38px] w-[60px] shrink-0 items-center justify-center rounded-[6px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.18)] sm:h-[40px] sm:w-[68px]';

function Payments() {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li className={tile} aria-label="Visa">
        <span className="text-[19px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>
      </li>
      <li className={tile} aria-label="Diners Club">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="11" fill="#0079be" />
          <circle cx="12" cy="12" r="8" fill="#fff" />
          <path d="M9.5 7.5v9a4.5 4.5 0 0 1 0-9zm5 0a4.5 4.5 0 0 1 0 9z" fill="#0079be" />
        </svg>
      </li>
      <li className={`${tile} relative overflow-hidden`} aria-label="Discover">
        <span className="-mt-2 text-[9px] font-extrabold text-[#222]">DISCOVER</span>
        <svg className="absolute bottom-0 right-0" width="34" height="14" viewBox="0 0 34 14" aria-hidden>
          <path d="M34 0v14H0C16 14 28 8 34 0z" fill="#f47216" />
        </svg>
      </li>
      <li className={tile} aria-label="Mastercard">
        <svg width="32" height="20" viewBox="0 0 32 20" aria-hidden>
          <circle cx="11" cy="10" r="9" fill="#eb001b" />
          <circle cx="21" cy="10" r="9" fill="#f79e1b" />
          <path d="M16 2.9a9 9 0 0 1 0 14.2 9 9 0 0 1 0-14.2z" fill="#ff5f00" />
        </svg>
      </li>
      <li className={tile} aria-label="Google Pay">
        <span className="flex items-center gap-0.5 text-[12px] font-medium text-[#5f6368]">
          <span className="text-[13px] font-bold text-[#4285f4]">G</span>Pay
        </span>
      </li>
    </ul>
  );
}

/* ---------- component ---------- */

export default function Footer() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <footer className="relative bg-[#FFF2EE] font-sans text-[#111]">
      <div className="mx-auto w-full max-w-[1600px] px-4 pb-6 pt-12 sm:px-8 lg:px-10 lg:pt-[84px]">

        {/* ===== top: brand + link columns ===== */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1fr_auto_auto_auto_auto] lg:gap-x-0">

          {/* brand */}
          <div className="col-span-2 lg:col-span-1 lg:max-w-[360px]">
            <Logo height={52} />
            <p className="mt-5 max-w-[340px] text-[16px] leading-[25.5px] text-[#4b4b5a]">
              This service has taken my business to a whole new level. The design and functionality
              and user friendly.
            </p>
            <div className="mt-4 flex items-center gap-4 text-[#444]">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="transition-colors hover:text-[#F4452B] focus-visible:text-[#F4452B] focus-visible:outline-none"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {columns.map((col, i) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className={
                i === 0
                  ? 'lg:ml-0 lg:w-[247px] lg:pl-0'
                  : i === 1
                  ? 'lg:w-[313px]'
                  : 'lg:w-[295px]'
              }
            >
              <h3 className="text-[18px] font-semibold leading-none">{col.title}</h3>
              <ul className="mt-[26px] space-y-[18px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[16px] leading-[23px] text-[#222] transition-colors hover:text-[#F4452B]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* contact */}
          <div className="lg:w-[240px]">
            <h3 className="text-[18px] font-semibold leading-none">Contact</h3>
            <address className="mt-[26px] text-[18px] font-medium not-italic leading-[26px]">
              4140 Parker Rd. Allentown
              <br />
              New Mexico 31134
            </address>
            <p className="mt-[22px] text-[16px] leading-6 text-[#222]">Supporter :</p>
            <a
              href="tel:+17045550127"
              className="mt-2 block text-[21px] font-medium leading-8 text-[#F4452B]"
            >
              +(704) 555-0127
            </a>
          </div>
        </div>

        {/* ===== card: newsletter + payments + legal ===== */}
        <div className="mt-12 rounded-[28px] bg-white px-5 py-8 sm:px-8 lg:mt-[84px] lg:rounded-[32px] lg:px-[50px] lg:py-[40px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <p className="max-w-[345px] pt-1 text-[16px] leading-[25.5px] text-[#4b4b5a]">
              This service has taken my business to a whole new level. The design and functionality
              are both outstanding and user friendly.
            </p>

            <div className="w-full lg:w-[478px]">
              <h3 className="text-[20px] font-semibold leading-7">Your Newsletter</h3>
              <form
                onSubmit={onSubmit}
                className="mt-[22px] flex h-[60px] items-center rounded-full bg-[#F5F6F8] py-2 pl-[30px] pr-2"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-[#222] outline-none border-none ring-0 placeholder:text-[#888]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#FF4426] text-white transition hover:bg-[#e03a1e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4426]"
                >
                  <svg
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

          <hr className="my-8 border-t border-[#E9E9EC] lg:mt-[44px] lg:mb-[28px]" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-[15px] font-medium leading-5">Payment Channels :</p>
              <Payments />
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:gap-x-[38px] lg:pb-2">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[15px] font-medium leading-6 text-[#111] transition-colors hover:text-[#F4452B]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== copyright ===== */}
        <p className="mt-6 text-center text-[16px] leading-6 text-[#111]">
          2026 <span className="text-[#F4452B]">Themepure</span> © All rights reserved
        </p>
      </div>

      {/* scroll to top */}
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-4 z-40 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 sm:right-6 lg:right-[30px]"
      >
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 15l6-6 6 6" />
        </svg>
      </button>
    </footer>
  );
}
