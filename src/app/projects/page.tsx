import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import { ChevronRight, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects in Ujjain | Shree Krishna Construction',
  description:
    'Explore Shree Krishna Super Market, Shree Ganesh Super Bazaar, and Shree Krishna Empire – commercial shops, commercial plots, and residential plots in Ujjain, Madhya Pradesh.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Clean Editorial Header */}
        <div className="bg-[#F7F6F2] border-b border-stone-200/80 py-14 mb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs text-charcoal-subtle mb-6">
              <Link href="/" className="hover:text-forest-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-charcoal font-semibold">Projects</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
                  Shree Krishna Construction
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-charcoal mb-3">
                  Our Property Projects
                </h1>
                <p className="text-base text-charcoal-muted leading-relaxed">
                  Explore commercial shops, commercial plots, and residential colony plots across Indore Road, Simhastha Bypass Road, and Gram Nagziri in Ujjain.
                </p>
              </div>

              <a
                href="tel:9575131552"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors self-start lg:self-auto flex-shrink-0"
              >
                <Phone className="w-4 h-4 text-emerald-200" />
                <span>Call 9575131552</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsExplorer showAllUnitsWhenFiltered={true} />
        </div>
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
