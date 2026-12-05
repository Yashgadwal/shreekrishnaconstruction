'use client';

import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-200">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="sm" />

            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-sm">
              Commercial shops, commercial plots, and residential developments across Ujjain with transparent advisory and guided site visits.
            </p>

            <div className="pt-1 space-y-2 text-xs text-charcoal-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-forest-800 flex-shrink-0" />
                <span>Ujjain, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-forest-800 flex-shrink-0" />
                <a href="tel:9575131552" className="hover:text-forest-900 font-semibold">
                  +91 9575131552
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-muted">
              <li>
                <Link href="/" className="hover:text-forest-900 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-forest-900 transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-forest-900 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#why-us" className="hover:text-forest-900 transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/#ujjain" className="hover:text-forest-900 transition-colors">
                  Ujjain Locations
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-forest-900 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* 3 Main Projects */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Projects
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-muted">
              <li>
                <Link
                  href="/projects/shree-krishna-super-market"
                  className="hover:text-forest-900 transition-colors"
                >
                  Shree Krishna Super Market
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/shree-ganesh-super-bazaar"
                  className="hover:text-forest-900 transition-colors"
                >
                  Shree Ganesh Super Bazaar
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/shree-krishna-empire"
                  className="hover:text-forest-900 transition-colors"
                >
                  Shree Krishna Empire
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-muted">
              <li>
                <Link href="/privacy" className="hover:text-forest-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-forest-900 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Verification Notice */}
        <p className="text-[11px] text-charcoal-subtle leading-relaxed py-6 border-b border-stone-100">
          Layout drawings, site dimensions, and concept plans presented on this website are based on architectural drafts for discussion and reference. Measurements, regulatory approvals, pricing, and availability should be confirmed directly with Shree Krishna Construction at +91 9575131552 prior to any agreement.
        </p>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-subtle pt-6">
          <p>© {currentYear} Shree Krishna Construction. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-charcoal transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-charcoal transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
