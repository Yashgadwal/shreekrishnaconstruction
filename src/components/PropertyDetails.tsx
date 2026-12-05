'use client';

import React, { useState } from 'react';
import { Property } from '@/types/property';
import {
  Maximize2,
  Ruler,
  Navigation,
  Compass,
  SunMedium,
  Milestone,
  Building2,
  Home,
  Building,
  Briefcase,
  TrendingUp,
  Sparkles,
  Wallet,
  Truck,
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Send,
  AlertCircle
} from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
}

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    message: `Hello, I would like to schedule a site visit or know more details regarding "${property.name}".`,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${property.name}. Please share more details.`
  );
  const whatsappUrl = `https://wa.me/919575131552?text=${whatsappMessage}`;

  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Maximize2':
        return <Maximize2 className="w-4 h-4 text-forest-700" />;
      case 'Ruler':
        return <Ruler className="w-4 h-4 text-forest-700" />;
      case 'Navigation':
        return <Navigation className="w-4 h-4 text-forest-700" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-forest-700" />;
      case 'SunMedium':
        return <SunMedium className="w-4 h-4 text-forest-700" />;
      case 'Milestone':
        return <Milestone className="w-4 h-4 text-forest-700" />;
      case 'Building2':
        return <Building2 className="w-4 h-4 text-forest-700" />;
      case 'Home':
        return <Home className="w-4 h-4 text-forest-700" />;
      case 'Building':
        return <Building className="w-4 h-4 text-forest-700" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-forest-700" />;
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4 text-forest-700" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-forest-700" />;
      case 'Wallet':
        return <Wallet className="w-4 h-4 text-forest-700" />;
      case 'Truck':
        return <Truck className="w-4 h-4 text-forest-700" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-forest-700" />;
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Client-side phone validation
    const cleanPhone = formState.phone.replace(/[\s-]/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formState.fullName,
          phone: cleanPhone,
          propertyName: property.name,
          propertySlug: property.slug,
          message: formState.message,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus('success');
        setFormState({ fullName: '', phone: '', message: '' });
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.error || 'Failed to submit inquiry. Please try again or call directly.');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please call directly at 9575131552.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Left 2 Columns: Property Details, Highlights & Description */}
      <div className="lg:col-span-2 space-y-8">
        {/* Core Specs Grid */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-subtle">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-charcoal-subtle mb-5">
            Plot Specifications & Metrics
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
              <span className="text-[11px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1.5 mb-1">
                <Maximize2 className="w-3.5 h-3.5 text-forest-700" />
                Plot Area
              </span>
              <span className="text-base sm:text-lg font-bold text-charcoal">
                {property.areaSqFt.toLocaleString('en-IN')} <span className="text-xs font-normal">Sq. Ft.</span>
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
              <span className="text-[11px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1.5 mb-1">
                <Ruler className="w-3.5 h-3.5 text-forest-700" />
                Dimensions
              </span>
              <span className="text-base sm:text-lg font-bold text-charcoal">
                {property.plotDimensions}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
              <span className="text-[11px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1.5 mb-1">
                <Navigation className="w-3.5 h-3.5 text-forest-700" />
                Road Width
              </span>
              <span className="text-xs sm:text-sm font-bold text-charcoal leading-tight mt-0.5">
                {property.roadWidth}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
              <span className="text-[11px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1.5 mb-1">
                <SunMedium className="w-3.5 h-3.5 text-forest-700" />
                Facing / Vastu
              </span>
              <span className="text-xs sm:text-sm font-bold text-charcoal leading-tight mt-0.5">
                {property.facing || 'Contact for details'}
              </span>
            </div>
          </div>
        </div>

        {/* Property Highlights */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-subtle">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <h2 className="text-base font-bold text-charcoal flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-forest-900" />
              <span>Verified Property Highlights</span>
            </h2>
            <span className="text-xs text-charcoal-subtle">
              Verified ground specifications
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {property.highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 bg-surface-muted/60"
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                  {getHighlightIcon(h.iconName)}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-charcoal-subtle uppercase">
                    {h.label}
                  </span>
                  <span className="text-sm font-semibold text-charcoal">
                    {h.value || 'Contact for details'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comprehensive Description */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-subtle">
          <h2 className="text-base font-bold text-charcoal mb-4">
            About This Property
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            {property.longDescription.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Sticky Action & Direct Inquiry Card */}
      <div className="lg:col-span-1 lg:sticky lg:top-24 space-y-6">
        {/* Contact Action Card */}
        <div className="bg-white rounded-2xl border border-forest-900/20 p-6 shadow-card hover:shadow-card-hover transition-all">
          <div className="mb-5 pb-5 border-b border-gray-100">
            <span className="text-xs uppercase tracking-wider font-semibold text-forest-800">
              Direct Owner & Site Coordinator
            </span>
            <h3 className="text-xl font-bold text-charcoal mt-1">
              Interested in This Property?
            </h3>
            <p className="text-xs text-charcoal-muted mt-1">
              Connect directly with Shree Krishna Construction to arrange an on-site visit or discuss paperwork.
            </p>
          </div>

          {/* Highly Visible Action Buttons */}
          <div className="flex flex-col gap-3 mb-6">
            <a
              href="tel:9575131552"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 shadow-sm transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-300" />
              <span>Call Now: 9575131552</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-forest-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-forest-800" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Quick Inquiry Form */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mb-3">
              Request a Callback / Site Visit
            </h4>

            {submitStatus === 'success' ? (
              <div className="p-4 rounded-xl bg-forest-50 border border-forest-200 text-forest-900 text-xs">
                <div className="flex items-center gap-2 font-bold text-sm text-forest-800 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-forest-700" />
                  Inquiry Received
                </div>
                <p>
                  Thank you! Our representative will call you at your provided number regarding <strong>{property.name}</strong> shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3">
                {submitStatus === 'error' && (
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold text-charcoal-subtle uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-charcoal-subtle uppercase mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-charcoal-subtle uppercase mb-1">
                    Message
                  </label>
                  <textarea
                    rows={2}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-semibold text-charcoal bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 text-forest-700" />
                  <span>{isSubmitting ? 'Sending Request...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Office & Trust Information */}
        <div className="bg-surface-muted rounded-2xl border border-gray-200/80 p-5 text-xs text-charcoal-subtle space-y-2">
          <div className="font-semibold text-charcoal flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-forest-700" />
            <span>Shree Krishna Construction</span>
          </div>
          <p>Local Office: Ujjain, Madhya Pradesh</p>
          <p>Hours: Monday – Sunday (9:00 AM – 7:30 PM)</p>
          <p className="text-[11px] pt-2 border-t border-gray-200">
            Note: Site visits available upon prior appointment with our Ujjain team.
          </p>
        </div>
      </div>
    </div>
  );
}
