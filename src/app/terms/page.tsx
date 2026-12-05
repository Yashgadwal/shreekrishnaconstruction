import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Shree Krishna Construction Ujjain',
  description: 'Terms and Conditions and Illustrative Data Notice for Shree Krishna Construction in Ujjain.',
};

export default function TermsPage() {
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
            <span className="text-charcoal font-semibold">Terms & Conditions</span>
          </nav>

          <div className="border-b border-gray-100 pb-8 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-forest-50 border border-forest-100 px-3 py-1 rounded-full">
              Legal
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal mt-3 mb-2">
              Terms & Conditions
            </h1>
            <p className="text-xs text-charcoal-subtle">
              Shree Krishna Construction • Ujjain, Madhya Pradesh
            </p>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">
                1. Illustrative Sample Listings Disclaimer
              </h2>
              <div className="p-4 rounded-xl bg-surface-muted border border-gray-200 text-xs sm:text-sm text-charcoal">
                <p>
                  <strong>Important Notice:</strong> All property listings, photographs, plot dimensions, and pricing figures showcased on this website are illustrative dummy listings provided for sample demonstration purposes. They are not presented as verified or genuinely available properties. For actual on-ground availability in Ujjain, clients are requested to verify documentation and visit our office directly.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">2. No Guaranteed Return Claims</h2>
              <p>
                Shree Krishna Construction does not make unsupported financial claims such as guaranteed returns, speculative appreciation rates, or unsolicited investment advisories. Property values vary based on market conditions, municipal developments, and legal clearances.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">3. On-Site Inspection & Verification</h2>
              <p>
                Potential buyers are always encouraged to conduct independent title searches, land demarcation verifications, and physical site inspections before entering into any formal property agreements in Ujjain.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-charcoal">4. Inquiries & Communication</h2>
              <p>
                Submitting an inquiry through this website initiates direct communication with Shree Krishna Construction representatives via phone (+91 9575131552) or WhatsApp for property consultation.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
