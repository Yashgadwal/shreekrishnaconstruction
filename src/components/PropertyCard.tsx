'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/types/property';
import {
  MapPin,
  Maximize2,
  Ruler,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Compass,
  Eye,
  Camera,
  Navigation
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onQuickView?: (property: Property) => void;
  viewMode?: 'grid' | 'list';
}

export default function PropertyCard({
  property,
  onQuickView,
  viewMode = 'grid',
}: PropertyCardProps) {
  const primaryImage = property.images[0] || {
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    alt: property.name,
    caption: property.name,
  };

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${property.name} (${property.priceFormatted}). Please share more details.`
  );
  const whatsappUrl = `https://wa.me/919575131552?text=${whatsappMessage}`;

  // If List View is active
  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-subtle hover:shadow-card-hover transition-all duration-300 flex flex-col md:flex-row hover:border-forest-900/30">
        {/* Left Side: Thumbnail with Badges */}
        <div className="relative h-60 md:h-auto md:w-80 lg:w-96 flex-shrink-0 overflow-hidden bg-gray-100">
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt || property.name}
            fill
            sizes="(max-width: 768px) 100vw, 384px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />

          {/* Badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5 z-10">
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm">
              {property.type}
            </span>
            {property.isCornerPlot && (
              <span className="px-2 py-1 rounded-md text-xs font-semibold bg-forest-900 text-white shadow-sm flex items-center gap-1">
                <Compass className="w-3 h-3 text-emerald-300" />
                Corner
              </span>
            )}
          </div>

          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
            <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-black/60 text-white/90 backdrop-blur-sm flex items-center gap-1">
              <Camera className="w-3 h-3" />
              {property.images.length}
            </span>
          </div>

          {/* Quick View Button for Desktop */}
          {onQuickView && (
            <button
              onClick={() => onQuickView(property)}
              className="absolute inset-0 m-auto w-fit h-fit px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-charcoal text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-card flex items-center gap-1.5 backdrop-blur-sm"
              aria-label={`Quick view ${property.name}`}
            >
              <Eye className="w-3.5 h-3.5 text-forest-800" />
              <span>Quick Preview</span>
            </button>
          )}

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white md:hidden">
            <span className="text-xs font-medium flex items-center gap-1 text-white/95 drop-shadow">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              {property.location}
            </span>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-forest-800 flex items-center gap-1 bg-forest-50 px-2 py-0.5 rounded border border-forest-100">
                  <MapPin className="w-3 h-3 text-forest-700" />
                  {property.location}
                </span>
                <span className="text-[11px] font-medium text-charcoal-subtle">
                  Sample Listing
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-charcoal block">
                  {property.priceFormatted}
                </span>
                <span className="text-xs font-medium text-charcoal-subtle">
                  {property.pricePerSqFtFormatted}
                </span>
              </div>
            </div>

            <Link href={`/properties/${property.slug}`}>
              <h3 className="text-lg font-bold text-charcoal group-hover:text-forest-900 transition-colors mb-2">
                {property.name}
              </h3>
            </Link>

            <p className="text-xs text-charcoal-muted line-clamp-2 leading-relaxed mb-4">
              {property.description}
            </p>

            {/* Specifications Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-gray-100 mb-4 bg-surface-muted/50 px-3.5 rounded-xl">
              <div className="flex items-center gap-2">
                <Maximize2 className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Area</span>
                  <span className="text-xs font-semibold text-charcoal">{property.areaSqFt.toLocaleString('en-IN')} Sq. Ft.</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Ruler className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Dimensions</span>
                  <span className="text-xs font-semibold text-charcoal">{property.plotDimensions}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Road Width</span>
                  <span className="text-xs font-semibold text-charcoal truncate">{property.roadWidth}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Facing</span>
                  <span className="text-xs font-semibold text-charcoal">{property.facing}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2.5 pt-2">
            <Link
              href={`/properties/${property.slug}`}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-5 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors shadow-sm"
            >
              <span>View Full Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300" />
            </Link>

            {onQuickView && (
              <button
                onClick={() => onQuickView(property)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold text-charcoal hover:text-forest-900 bg-surface-muted hover:bg-forest-50 border border-gray-200 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-forest-700" />
                <span>Quick View</span>
              </button>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-forest-900 hover:bg-forest-50 border border-gray-200 transition-colors"
              title="Inquire via WhatsApp"
              aria-label={`WhatsApp inquiry for ${property.name}`}
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
            </a>

            <a
              href="tel:9575131552"
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-charcoal hover:bg-gray-50 border border-gray-200 transition-colors"
              title="Call 9575131552"
              aria-label="Call for details"
            >
              <Phone className="w-4 h-4 text-forest-700" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Grid View (Default)
  return (
    <div className="group bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-subtle hover:shadow-card-hover transition-all duration-300 flex flex-col h-full hover:border-forest-900/30">
      {/* Property Thumbnail Image Container */}
      <div className="relative h-60 w-full overflow-hidden bg-gray-100">
        <Link href={`/properties/${property.slug}`} className="block w-full h-full">
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt || property.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Gradient Overlay for Tag Visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm">
            {property.type}
          </span>
          {property.isCornerPlot && (
            <span className="px-2 py-1 rounded-md text-xs font-semibold bg-forest-900 text-white shadow-sm flex items-center gap-1">
              <Compass className="w-3 h-3 text-emerald-300" />
              Corner
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-black/60 text-white/90 backdrop-blur-sm flex items-center gap-1">
            <Camera className="w-3 h-3" />
            {property.images.length}
          </span>
        </div>

        {/* Quick View Floating Action on Hover */}
        {onQuickView && (
          <button
            onClick={() => onQuickView(property)}
            className="absolute inset-0 m-auto w-fit h-fit px-3.5 py-1.5 rounded-xl bg-white/95 hover:bg-white text-charcoal text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-card flex items-center gap-1.5 backdrop-blur-sm z-10"
            aria-label={`Quick view ${property.name}`}
          >
            <Eye className="w-3.5 h-3.5 text-forest-800" />
            <span>Quick View</span>
          </button>
        )}

        {/* Bottom Image Overlay Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white pointer-events-none z-10">
          <span className="text-xs font-medium flex items-center gap-1 text-white/95 drop-shadow">
            <MapPin className="w-3.5 h-3.5 text-emerald-300" />
            {property.location}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded bg-forest-800/80 text-emerald-100 font-semibold backdrop-blur-sm">
            {property.status}
          </span>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price Header */}
          <div className="flex items-baseline justify-between mb-2">
            <div className="text-2xl font-extrabold tracking-tight text-charcoal">
              {property.priceFormatted}
            </div>
            <div className="text-xs font-medium text-charcoal-subtle">
              {property.pricePerSqFtFormatted}
            </div>
          </div>

          {/* Title */}
          <Link href={`/properties/${property.slug}`}>
            <h3 className="text-base font-bold text-charcoal group-hover:text-forest-900 transition-colors line-clamp-1 mb-2">
              {property.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-charcoal-muted line-clamp-2 leading-relaxed mb-4">
            {property.description}
          </p>

          {/* Specifications Grid */}
          <div className="grid grid-cols-2 gap-2.5 py-3 border-y border-gray-100 mb-4 bg-surface-muted/60 px-3 rounded-xl">
            <div className="flex items-center gap-2">
              <Maximize2 className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Plot Area</span>
                <span className="text-xs font-semibold text-charcoal">{property.areaSqFt.toLocaleString('en-IN')} Sq. Ft.</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Ruler className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-semibold text-charcoal-subtle">Dimensions</span>
                <span className="text-xs font-semibold text-charcoal">{property.plotDimensions}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <Link
            href={`/properties/${property.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300" />
          </Link>

          {onQuickView && (
            <button
              onClick={() => onQuickView(property)}
              className="p-2.5 rounded-xl text-charcoal hover:text-forest-900 bg-surface-muted hover:bg-forest-50 border border-gray-200 transition-colors"
              title="Quick Preview"
              aria-label={`Preview ${property.name}`}
            >
              <Eye className="w-4 h-4 text-forest-700" />
            </button>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center p-2.5 rounded-xl text-forest-900 hover:bg-forest-50 border border-gray-200 hover:border-forest-200 transition-colors"
            title="Inquire via WhatsApp"
            aria-label={`WhatsApp inquiry for ${property.name}`}
          >
            <MessageCircle className="w-4 h-4 text-emerald-700" />
          </a>

          <a
            href="tel:9575131552"
            className="inline-flex items-center justify-center p-2.5 rounded-xl text-charcoal hover:bg-gray-50 border border-gray-200 hover:border-gray-300 transition-colors"
            title="Call 9575131552"
            aria-label="Call for details"
          >
            <Phone className="w-4 h-4 text-forest-700" />
          </a>
        </div>
      </div>
    </div>
  );
}

