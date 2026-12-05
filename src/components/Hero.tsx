'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import { ArrowUpRight, PhoneCall, MapPin } from 'lucide-react';

export default function Hero() {
  // Showcase order: Shree Krishna Empire (sunlit gate), Shree Krishna Super Market (3D highway), Shree Ganesh Super Bazaar (3D layout)
  const slides = [PROJECTS[2], PROJECTS[0], PROJECTS[1]];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = slides[activeIndex] || slides[0];
  const isBypassPoster = activeProject.id === 'shree-ganesh-super-bazaar';

  return (
    <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Editorial Headline Block */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7F6F2] border border-stone-200/90 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 mb-6">
            <MapPin className="w-3.5 h-3.5 text-forest-800" />
            <span>Shree Krishna Construction • Ujjain</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-[64px] font-medium tracking-[-0.02em] text-charcoal leading-[1.06] mb-5">
            Find Your Perfect Property in Ujjain.
          </h1>

          <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed font-normal max-w-2xl mx-auto mb-8">
            Explore commercial shops, commercial plots, and residential colony plots across Indore Road, Simhastha Bypass Road, and Gram Nagziri.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <span>Explore Our Projects</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-200" />
            </Link>

            <a
              href="tel:9575131552"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-charcoal bg-white hover:bg-[#F7F6F2] border border-stone-300 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-forest-800" />
              <span>Call 9575131552</span>
            </a>
          </div>
        </div>

        {/* Pure Unobscured Architectural Showcase Frame */}
        <div className="relative rounded-[28px] overflow-hidden border border-stone-200 bg-[#F7F6F2] shadow-elevated">
          <div className="relative w-full h-[300px] sm:h-[440px] lg:h-[540px] overflow-hidden">
            <Image
              src={activeProject.heroImage}
              alt={activeProject.heroImageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className={`transition-all duration-500 ${
                isBypassPoster
                  ? 'object-cover object-[50%_26%]'
                  : 'object-cover object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

            {/* Clean Bottom Overlay: Project Info + View Link */}
            <div className="absolute bottom-20 sm:bottom-20 left-5 right-5 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white z-10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200 block mb-1">
                  {activeProject.projectType}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white leading-tight">
                  {activeProject.name}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-xl line-clamp-1">
                  {activeProject.location}
                </p>
              </div>

              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 hover:bg-white text-charcoal text-xs font-semibold shadow-sm transition-colors self-start sm:self-auto flex-shrink-0"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-forest-900" />
              </Link>
            </div>
          </div>

          {/* Sleek Docked 3-Project Switcher Bar */}
          <div className="relative z-20 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 sm:px-6 py-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {slides.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-left transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#F7F6F2] text-forest-950 border border-stone-300/80'
                        : 'text-charcoal-muted hover:text-charcoal hover:bg-stone-50 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-subtle block">
                        0{idx + 1} • {proj.projectType}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold truncate block">
                        {proj.name}
                      </span>
                    </div>
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        isActive ? 'bg-forest-900' : 'bg-stone-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
