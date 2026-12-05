import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Shree Krishna Construction Ujjain',
  description: 'Privacy Policy for Shree Krishna Construction real estate advisory and inquiries in Ujjain.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-charcoal-subtle mb-6">
            <Link href="/" className="hover:text-forest-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-charcoal font-semibold">Privacy Policy</span>
          </nav>

          <div className="border-b border-gray-100 pb-8 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-forest-50 border border-forest-100 px-3 py-1 rounded-full">
              Legal
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal mt-3 mb-2">
              Privacy Policy
            </h1>
            <p className="text-xs text-charcoal-subtle">
              Last Updated: November 2026 • Shree Krishna Construction, Ujjain, Madhya Pradesh
            </p>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">1. Information We Collect</h2>
              <p>
                When you interact with Shree Krishna Construction through our website, inquiry forms, phone calls, or WhatsApp messaging, we may collect your name, phone number, email address, and specific property interests in Ujjain.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">2. Purpose of Data Use</h2>
              <p>
                The information collected is used solely to respond to your property queries, coordinate on-site plot visits, provide accurate documentation guidance, and discuss availability regarding real estate opportunities in Ujjain.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">3. Non-Disclosure & Security</h2>
              <p>
                We do not sell, rent, or lease your personal contact details to third-party telemarketers. All inquiry records are securely handled by our authorized coordinators.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">4. Contacting Us</h2>
              <p>
                If you have questions regarding your inquiry records or wish to update your details, contact Shree Krishna Construction directly at +91 9575131552 or visit our office in Ujjain, Madhya Pradesh.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
