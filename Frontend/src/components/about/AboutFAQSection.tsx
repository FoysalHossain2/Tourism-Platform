'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is Torisom?',
    answer:
      'Torisom is a travel platform that connects adventurers with handpicked destinations and expert local guides. We curate unique travel experiences for every type of traveler, from solo explorers to family vacationers.',
  },
  {
    question: 'How do I book a tour through Torisom?',
    answer:
      'Booking is simple. Browse our destinations, choose your preferred tour package, select your travel dates, and complete your secure booking online. Our team will confirm your reservation within 24 hours.',
  },
  {
    question: 'Can I customize my travel itinerary?',
    answer:
      'Absolutely! We offer fully customizable travel packages. Contact our travel experts to tailor an itinerary that perfectly fits your preferences, budget, and schedule.',
  },
  {
    question: 'Are your guides certified professionals?',
    answer:
      'Yes. All our guides are licensed, certified, and have extensive local knowledge. They undergo regular training to ensure your safety and provide the best travel experience.',
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'We offer flexible cancellation options. Full refunds are available for cancellations made 14 days before the tour start date. For cancellations within 7 days, a 50% refund applies.',
  },
  {
    question: 'Do you offer travel insurance support?',
    answer:
      'We partner with leading travel insurance providers to offer comprehensive coverage. You can add travel insurance during the checkout process for added peace of mind.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all ${
        open ? 'border-[#FF4A1C]/30 bg-orange-50/40' : 'border-gray-100 bg-white'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className={`text-sm font-semibold ${open ? 'text-[#FF4A1C]' : 'text-gray-900'}`}>
          {question}
        </span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
            open ? 'bg-[#FF4A1C] text-white' : 'bg-gray-100 text-gray-500'
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div className="px-5 pb-5">
          <p className="text-gray-600 text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function AboutFAQSection() {
  return (
    <section className="w-full max-w-[1630px] mx-auto px-4 sm:px-6 md:px-10 py-14 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Header */}
        <div>
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#FF4A1C] mb-3">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Helpful answers for<br className="hidden sm:block" /> smart travelers
          </h2>
          <p className="text-gray-500 text-base leading-relaxed max-w-sm">
            Find answers to our most commonly asked questions. If you need more help, our support team is always here.
          </p>
        </div>

        {/* Right: FAQ accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
