'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/data/projects';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    propertyInterestedIn: 'General Inquiry / Consultation',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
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
          fullName: formData.fullName,
          phone: cleanPhone,
          propertyName: formData.propertyInterestedIn,
          message: formData.message,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus('success');
        setFormData({
          fullName: '',
          phone: '',
          propertyInterestedIn: 'General Inquiry / Consultation',
          message: '',
        });
      } else {
        setSubmitStatus('error');
        setErrorMessage(
          data.error || 'Failed to submit inquiry. Please call directly at 9575131552.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please call directly at 9575131552.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappGeneralUrl = `https://wa.me/919575131552?text=${encodeURIComponent(
    'Hello Shree Krishna Construction, I would like to inquire about your projects in Ujjain.'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Consultation */}
          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 block mb-2">
              Get In Touch
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-medium tracking-tight text-charcoal leading-[1.12] mb-5">
              Let&apos;s Find Your Perfect Property.
            </h2>

            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-8">
              Connect directly with Shree Krishna Construction to discuss pricing, current availability, and accompanied site visits across our Ujjain projects.
            </p>

            <div className="divide-y divide-stone-200 border-y border-stone-200 mb-8 text-sm">
              <div className="py-4 flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-forest-800 flex-shrink-0" />
                <div>
                  <span className="text-xs text-charcoal-subtle block">Location</span>
                  <span className="font-medium text-charcoal">Ujjain, Madhya Pradesh</span>
                </div>
              </div>

              <div className="py-4 flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-forest-800 flex-shrink-0" />
                <div>
                  <span className="text-xs text-charcoal-subtle block">Direct Phone</span>
                  <a href="tel:9575131552" className="font-semibold text-charcoal hover:text-forest-900">
                    +91 9575131552
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center gap-3.5">
                <Clock className="w-4 h-4 text-forest-800 flex-shrink-0" />
                <div>
                  <span className="text-xs text-charcoal-subtle block">Site Visits</span>
                  <span className="font-medium text-charcoal">Monday – Sunday • 9:00 AM – 7:30 PM</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:9575131552"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-xs sm:text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-200" />
                <span>Call 9575131552</span>
              </a>

              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-xs sm:text-sm font-semibold text-charcoal bg-[#F7F6F2] hover:bg-stone-200/70 border border-stone-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-forest-800" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Minimal Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F6F2] rounded-3xl border border-stone-200/90 p-7 sm:p-10">
              <h3 className="font-serif text-2xl font-medium text-charcoal mb-1.5">
                Send an Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted mb-6">
                Share your details and preferred project to receive a direct callback.
              </p>

              {submitStatus === 'success' ? (
                <div className="p-6 rounded-2xl bg-white border border-stone-200 space-y-3">
                  <div className="flex items-center gap-2 text-forest-900 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5 text-forest-700" />
                    <span>Enquiry Received</span>
                  </div>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    Thank you. Your inquiry has been saved and our team will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="text-xs font-semibold text-forest-900 underline underline-offset-4"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {submitStatus === 'error' && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-charcoal-muted mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-forest-900 text-charcoal"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-charcoal-muted mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-forest-900 text-charcoal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted mb-1.5">
                      Project Interested In
                    </label>
                    <select
                      value={formData.propertyInterestedIn}
                      onChange={(e) =>
                        setFormData({ ...formData, propertyInterestedIn: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-forest-900 text-charcoal"
                    >
                      <option value="General Inquiry / Consultation">
                        General Inquiry / Consultation
                      </option>
                      {PROJECTS.map((proj) => (
                        <option key={proj.id} value={proj.name}>
                          {proj.name} ({proj.projectType})
                        </option>
                      ))}
                      <option value="Commercial Shops Inquiry">Commercial Shops Inquiry</option>
                      <option value="Commercial Plots Inquiry">Commercial Plots Inquiry</option>
                      <option value="Residential Plots Inquiry">
                        Residential Plots Inquiry (Shree Krishna Empire)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Preferred shop/plot, questions, or site visit request..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-forest-900 text-charcoal resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 text-emerald-200" />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
