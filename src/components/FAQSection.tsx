'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What types of properties are available across your three projects?',
      a: 'We showcase commercial shops and commercial plots at Shree Krishna Super Market (Indore Road) and Shree Ganesh Super Bazaar (Simhastha Bypass Road), alongside commercial shops and residential colony plots at Shree Krishna Empire (Gram Nagziri).',
    },
    {
      q: 'How can I check pricing and current unit availability?',
      a: 'Pricing and live unit availability are shared directly upon enquiry. Click "Enquire for Price" on any project or unit, call +91 9575131552, or message us on WhatsApp.',
    },
    {
      q: 'How do I schedule an accompanied on-site visit in Ujjain?',
      a: 'Call +91 9575131552 or submit an enquiry through our contact form to schedule a direct site visit with our Ujjain team.',
    },
    {
      q: 'Are layout dimensions finalized or subject to site verification?',
      a: 'All displayed layout sheets and concept plans are based on client-supplied architectural drafts for discussion. Exact dimensions, boundaries, and regulatory clearances are verified on site prior to formal agreement.',
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#F7F6F2] border-b border-stone-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-charcoal">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="border-y border-stone-300/80 divide-y divide-stone-300/80">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-6 text-left flex items-center justify-between gap-6 focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-medium text-charcoal group-hover:text-forest-900 transition-colors">
                    {faq.q}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center flex-shrink-0 text-charcoal">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-10 text-sm text-charcoal-muted leading-relaxed">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
