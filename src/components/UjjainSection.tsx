'use client';

import React from 'react';
import Image from 'next/image';

export default function UjjainSection() {
  const highlights = [
    {
      eyebrow: 'Spiritual Landmark',
      title: 'Shri Mahakaleshwar Temple',
      description:
        'At the heart of Ujjain stands one of India’s twelve revered Jyotirlingas, anchoring the city’s timeless spiritual and cultural identity.',
      image: '/media/ujjain/mahakaleshwar-temple.jpg',
    },
    {
      eyebrow: 'Civic Heritage',
      title: 'Mahakal Lok Corridor',
      description:
        'Expansive sandstone colonnades, landscaped pedestrian plazas, and modernized civic corridors shaping Ujjain’s urban landscape.',
      image: '/media/ujjain/ujjain-temple-complex.jpg',
    },
    {
      eyebrow: 'Riverfront & Cityscape',
      title: 'Holy Shipra River & Ram Ghat',
      description:
        'Serene riverside ghats along the Shipra River connected to growing commercial and residential corridors across the city.',
      image: '/media/ujjain/ram-ghat-shipra.jpg',
    },
  ];

  return (
    <section id="ujjain" className="py-20 sm:py-24 bg-white border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
            Our Home Market
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-charcoal leading-tight mb-3">
            Make Ujjain Your Next Address.
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Serving buyers across Ujjain’s enduring heritage landmarks, expanding road corridors, and planned commercial and residential neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div key={idx} className="group">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 mb-5">
                <Image
                  src={item.image}
                  alt={`${item.title} in Ujjain, Madhya Pradesh`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-800 block mb-1.5">
                {item.eyebrow}
              </span>
              <h3 className="font-serif text-xl font-medium text-charcoal mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
