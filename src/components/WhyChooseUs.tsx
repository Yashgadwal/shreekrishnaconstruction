'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Compass, MessageSquareCheck, UserCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Trusted Guidance',
      description:
        'Clear verification of layout markings, boundary dimensions, and essential registry documentation at every step.',
    },
    {
      icon: Compass,
      title: 'Prime Locations',
      description:
        'Projects situated along Ujjain’s key corridors including Indore Road, Simhastha Bypass Road, and Gram Nagziri.',
    },
    {
      icon: MessageSquareCheck,
      title: 'Transparent Communication',
      description:
        'Direct buyer-advisor clarity on dimensions, access roads, and pricing without hidden assumptions.',
    },
    {
      icon: UserCheck,
      title: 'Personalized Assistance',
      description:
        'Accompanied on-site visits and tailored guidance matched to your commercial or residential requirements.',
    },
  ];

  return (
    <section id="why-us" className="py-20 sm:py-24 bg-white border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading + Authentic Ujjain Visual */}
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
              Our Approach
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-charcoal leading-tight mb-6">
              Principles Behind Every Project
            </h2>

            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-stone-200 bg-stone-100 shadow-card">
              <Image
                src="/media/ujjain/simhasth-shipra-ghat.jpg"
                alt="Traditional sandstone pavilions along Ram Ghat in Ujjain, Madhya Pradesh"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Clean 2x2 Architectural Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 lg:pt-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="pt-6 border-t border-stone-200 hover:border-forest-900 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F7F6F2] flex items-center justify-center text-forest-900 mb-4 group-hover:bg-forest-900 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-charcoal mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
