'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Phone,
  MessageCircle,
  Building2,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export interface EnquiryTarget {
  projectName: string;
  unitTitle?: string;
  unitType?: string;
  dimensions?: string;
  location: string;
}

interface EnquiryModalProps {
  target: EnquiryTarget | null;
  onClose: () => void;
}

export default function EnquiryModal({ target, onClose }: EnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (target) {
      const subject = target.unitTitle
        ? `${target.unitTitle} (${target.projectName})`
        : target.projectName;
      setMessage(
        `Hello, I would like pricing and availability details for ${subject}.`
      );
      setSubmitStatus('idle');
      setErrorMessage('');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [target]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!target) return null;

  const subjectLabel = target.unitTitle
    ? `${target.unitTitle} – ${target.projectName}`
    : target.projectName;

  const whatsappUrl = `https://wa.me/919575131552?text=${encodeURIComponent(
    `Hello Shree Krishna Construction, I am interested in ${subjectLabel}${
      target.dimensions ? ` (${target.dimensions})` : ''
    }. Please share pricing and details.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const cleanPhone = phone.replace(/[\s-]/g, '');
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
          fullName,
          phone: cleanPhone,
          propertyName: subjectLabel,
          message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus('success');
        setFullName('');
        setPhone('');
      } else {
        setSubmitStatus('error');
        setErrorMessage(
          data.error || 'Could not submit inquiry. Please call 9575131552.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please call 9575131552 directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl border border-gray-200 shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-surface-muted hover:bg-gray-200 text-charcoal transition-colors"
          aria-label="Close enquiry dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-8 pb-5 border-b border-gray-100">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-forest-50 border border-forest-100 text-[11px] font-semibold text-forest-900 mb-2">
            <Building2 className="w-3 h-3 text-forest-700" />
            <span>Direct Project & Price Enquiry</span>
          </div>
          <h3 className="text-xl font-bold text-charcoal leading-snug">
            {subjectLabel}
          </h3>
          <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-charcoal-subtle">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
              {target.location}
            </span>
          </div>
          {target.dimensions && (
            <p className="text-xs font-medium text-charcoal-muted mt-1.5">
              Dimensions: <strong className="text-charcoal">{target.dimensions}</strong>
            </p>
          )}
        </div>

        {/* Instant Call & WhatsApp Actions */}
        <div className="py-5 border-b border-gray-100 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
            Instant Direct Contact
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:9575131552"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-emerald-300" />
              <span>Call 9575131552</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-forest-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-forest-800" />
              <span>WhatsApp for Price</span>
            </a>
          </div>
        </div>

        {/* Optional Callback Request Form */}
        <div className="pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mb-3">
            Or Request a Callback
          </p>

          {submitStatus === 'success' ? (
            <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200 text-xs text-forest-950 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-forest-900">
                <CheckCircle2 className="w-4 h-4 text-forest-700" />
                <span>Enquiry Sent Successfully</span>
              </div>
              <p className="text-charcoal-muted">
                Thank you. Our team will contact you shortly with pricing and site visit details for{' '}
                <strong>{subjectLabel}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {submitStatus === 'error' && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                />
                <input
                  type="tel"
                  required
                  placeholder="10-Digit Mobile *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900"
                />
              </div>

              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-charcoal bg-surface-muted hover:bg-gray-200 border border-gray-200 transition-colors disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5 text-forest-700" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Callback Request'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
