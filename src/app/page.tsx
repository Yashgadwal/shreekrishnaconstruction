'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LuxuryProjectShowcase from '@/components/LuxuryProjectShowcase';
import WhyChooseUs from '@/components/WhyChooseUs';
import AboutSection from '@/components/AboutSection';
import UjjainSection from '@/components/UjjainSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col selection:bg-emerald-100 selection:text-forest-900">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <LuxuryProjectShowcase />
        <WhyChooseUs />
        <AboutSection />
        <UjjainSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
