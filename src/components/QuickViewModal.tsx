'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/types/property';
import {
  X,
  MapPin,
  Maximize2,
  Ruler,
  Navigation,
  Compass,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface QuickViewModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function QuickViewModal({ property, onClose }: QuickViewModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [property]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (property) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const activeImage = property.images[activeImageIndex] || property.images[0];
  const whatsappUrl = `https://wa.me/919575131552?text=${encodeURIComponent(
    `Hello, I am interested in ${property.name}. Please share more details.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-charcoal shadow-md transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Preview with Carousel */}
        <div className="w-full md:w-1/2 relative bg-gray-900 flex flex-col justify-between min-h-[280px] md:min-h-[460px]">
          <div className="relative flex-1 w-full h-full">
            <Image
              src={activeImage.url}
              alt={activeImage.alt || property.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm">
                {property.type}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/60 text-white backdrop-blur-sm">
                Photo {activeImageIndex + 1} of {property.images.length}
              </span>
            </div>

            {/* Image Navigation Controls */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev === 0 ? property.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-sm transition-transform hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) =>
                      prev === property.images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-charcoal shadow-sm transition-transform hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium drop-shadow line-clamp-1">
              {activeImage.caption || activeImage.alt}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="p-3 bg-black/40 flex items-center gap-2 overflow-x-auto z-10">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-12 h-10 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                  idx === activeImageIndex ? 'border-emerald-400 scale-105' : 'border-transparent opacity-60'
                }`}
              >
                <Image src={img.url} alt="" fill sizes="48px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Property Quick Details */}
        <div className="w-full md:w-1/2 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-charcoal-subtle mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-forest-700" />
              <span>{property.location}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-charcoal leading-snug mb-3">
              {property.name}
            </h3>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 pb-4 mb-4 border-b border-gray-100">
              <span className="text-2xl sm:text-3xl font-extrabold text-forest-900 tracking-tight">
                {property.priceFormatted}
              </span>
              <span className="text-xs text-charcoal-subtle font-medium">
                {property.pricePerSqFtFormatted}
              </span>
            </div>

            {/* Core Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-forest-700" />
                  Plot Area
                </span>
                <span className="text-sm font-bold text-charcoal mt-0.5">
                  {property.areaSqFt.toLocaleString('en-IN')} Sq. Ft.
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1">
                  <Ruler className="w-3 h-3 text-forest-700" />
                  Dimensions
                </span>
                <span className="text-sm font-bold text-charcoal mt-0.5">
                  {property.plotDimensions}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1">
                  <Navigation className="w-3 h-3 text-forest-700" />
                  Road Width
                </span>
                <span className="text-xs font-bold text-charcoal mt-0.5 truncate">
                  {property.roadWidth}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-muted border border-gray-100 flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle flex items-center gap-1">
                  <Compass className="w-3 h-3 text-forest-700" />
                  Facing
                </span>
                <span className="text-xs font-bold text-charcoal mt-0.5 truncate">
                  {property.facing}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-3 mb-6">
              {property.description}
            </p>
          </div>

          {/* Action Footer */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:9575131552"
                className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-charcoal hover:text-forest-900 bg-surface-muted hover:bg-forest-50 border border-gray-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-forest-700" />
                <span>Call 9575131552</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-semibold text-forest-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-forest-800" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            <Link
              href={`/properties/${property.slug}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <span>View Full Details & Interactive Map</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
