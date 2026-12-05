'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, MapPin, Check } from 'lucide-react';

export default function AboutSection() {
  const points = [
    {
      title: 'Local Ground Familiarity',
      text: 'Direct experience across Indore Road, Simhastha Bypass Road, and Gram Nagziri in Ujjain.',
    },
    {
      title: 'Transparent Process',
      text: 'Straightforward site walkthroughs, clear layout dimensions, and direct inquiry support.',
    },
    {
      title: 'Personal Consultation',
      text: 'One-on-one assistance for commercial retail spaces, commercial plots, and residential colony plots.',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F7F6F2] border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Clean Unencumbered Architectural Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-stone-200 shadow-card bg-stone-100">
              <Image
                src="/media/projects/shree-krishna-empire/entrance-gate-shops.jpg"
                alt="Shree Krishna Empire entrance gate and commercial shops in Ujjain"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
              About Us
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-medium tracking-tight text-charcoal leading-[1.12] mb-5">
              Building Trust. Finding the Right Space.
            </h2>

            <p className="text-base text-charcoal-muted leading-relaxed mb-8">
              Shree Krishna Construction helps people explore residential and commercial property opportunities in Ujjain. Our focus is to make property discovery simple, transparent, and convenient through personalized assistance.
            </p>

            <div className="divide-y divide-stone-200/90 border-y border-stone-200/90 mb-8">
              {points.map((pt, idx) => (
                <div key={idx} className="py-4 flex items-start gap-3.5">
                  <div className="w-5 h-5 rounded-full bg-forest-900 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal">{pt.title}</h3>
                    <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">{pt.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:9575131552"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-200" />
                <span>Speak with Our Team</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted">
                <MapPin className="w-3.5 h-3.5 text-forest-800" />
                <span>Ujjain, Madhya Pradesh</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
