import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Building2, Home, ArrowRight, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-28 px-4 sm:px-6">
        <div className="max-w-lg text-center">
          <div className="w-16 h-16 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-900 mx-auto mb-6 shadow-subtle">
            <Building2 className="w-8 h-8 text-forest-700" />
          </div>

          <span className="text-xs font-mono font-bold uppercase tracking-wider text-forest-800 bg-forest-50 border border-forest-100 px-3 py-1 rounded-full">
            Error 404
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal mt-4 mb-3">
            Property or Page Not Found
          </h1>

          <p className="text-sm text-charcoal-muted leading-relaxed font-normal mb-8">
            The property listing or page you are trying to view might have been moved, renamed, or is currently unavailable. You can explore our available listings or return home.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <Home className="w-4 h-4 text-emerald-300" />
              <span>Return Home</span>
            </Link>

            <Link
              href="/#properties"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-charcoal hover:text-forest-900 bg-surface-muted hover:bg-forest-50 border border-gray-200 transition-colors"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4 text-forest-700" />
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-charcoal-subtle flex items-center justify-center gap-2">
            <Phone className="w-3.5 h-3.5 text-forest-700" />
            <span>Need assistance? Call Shree Krishna Construction: +91 9575131552</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
