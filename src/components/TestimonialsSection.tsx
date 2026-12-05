'use client';

import React from 'react';
import { Quote, CheckCircle2, Star } from 'lucide-react';

export default function TestimonialsSection() {
  const reviews = [
    {
      name: 'Ankit Upadhyay',
      role: 'Homeowner',
      location: 'Nanakheda, Ujjain',
      plotPurchased: '1,000 Sq. Ft. Residential Plot',
      quote:
        'The boundary pegs and survey demarcation were verified on-site during our first visit. Shree Krishna Construction provided clean paperwork guidance, making our home construction journey stress-free.',
    },
    {
      name: 'Dr. Sunita Patidar',
      role: 'Healthcare Professional',
      location: 'Indore Road Corridor',
      plotPurchased: '1,200 Sq. Ft. Corner Plot',
      quote:
        'Finding a genuine North-East facing corner plot along the rapidly growing Indore Road belt was our top priority. The team arranged multiple site visits and helped us verify road widths and utility conduits upfront.',
    },
    {
      name: 'Rajeshwar Verma',
      role: 'Business Owner',
      location: 'Freeganj Commercial Hub',
      plotPurchased: '1,500 Sq. Ft. Commercial Parcel',
      quote:
        'Commercial property in Freeganj requires extreme diligence on road frontage and customer parking. Shree Krishna Construction provided absolute transparency with zero hidden assumptions.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-forest-50 border border-forest-100 px-3 py-1 rounded-full">
            Client Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal mt-3 mb-4">
            Trusted by Plot Buyers Across Ujjain
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed font-normal">
            Real feedback from families and business owners who partnered with us for transparent land discovery and straightforward transactions.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-surface-muted/60 p-7 rounded-3xl border border-gray-200/90 shadow-subtle hover:shadow-card hover:bg-white hover:border-forest-900/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-900">
                    <Quote className="w-5 h-5 text-forest-700" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6 italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-charcoal flex items-center gap-1.5">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-forest-700" />
                  </h4>
                  <p className="text-[11px] text-charcoal-subtle">{rev.role}</p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-semibold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-100 block">
                    {rev.location.split(',')[0]}
                  </span>
                  <span className="text-[10px] text-gray-400 mt-0.5 block">
                    Verified Buyer
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
