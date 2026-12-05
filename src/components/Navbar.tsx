'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { Phone, Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/#about' },
    { name: 'Ujjain', href: '/#ujjain' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-stone-200/80 py-3'
          : 'bg-white/85 backdrop-blur-md border-b border-stone-200/50 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <BrandLogo size="md" />

          {/* Centered Clean Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-charcoal-muted hover:text-charcoal transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:9575131552"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-charcoal-muted hover:text-forest-900 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-forest-800" />
              <span>9575131552</span>
            </a>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 px-4 py-2.5 rounded-full transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-200" />
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:9575131552"
              className="inline-flex items-center justify-center p-2 rounded-full text-forest-900 bg-stone-100 border border-stone-200"
              aria-label="Call 9575131552"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-charcoal hover:bg-stone-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 pt-4 pb-6 shadow-elevated mt-3">
          <div className="flex flex-col space-y-1 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-charcoal hover:text-forest-900 py-2.5 px-3 rounded-xl hover:bg-stone-50 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2.5">
            <a
              href="tel:9575131552"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-semibold text-charcoal bg-stone-100 border border-stone-200"
            >
              <Phone className="w-4 h-4 text-forest-800" />
              <span>Call 9575131552</span>
            </a>

            <a
              href="https://wa.me/919575131552?text=Hello%20Shree%20Krishna%20Construction,%20I%20would%20like%20to%20know%20about%20your%20projects%20in%20Ujjain."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-semibold text-forest-950 bg-emerald-50 border border-emerald-200"
            >
              <MessageCircle className="w-4 h-4 text-forest-800" />
              <span>WhatsApp Inquiry</span>
            </a>

            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-200" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
