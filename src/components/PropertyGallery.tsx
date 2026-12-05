'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { PropertyImage } from '@/types/property';
import { ChevronLeft, ChevronRight, Maximize2, X, Image as ImageIcon } from 'lucide-react';

interface PropertyGalleryProps {
  images: PropertyImage[];
  propertyName: string;
}

export default function PropertyGallery({ images, propertyName }: PropertyGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeImage = images[selectedIndex] || images[0];

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Handle keyboard arrow and escape navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handlePrev, handleNext]);

  // Prevent background scroll when lightbox is active
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  const categoryLabels: Record<string, string> = {
    aerial: 'Aerial Survey',
    boundary: 'Plot Boundary',
    road: 'Access Road',
    surroundings: 'Surroundings',
    layout: 'Layout Plan',
    entrance: 'Entry Boulevard',
  };

  return (
    <div className="w-full">
      {/* Main Large Display Image */}
      <div className="relative w-full h-[340px] sm:h-[460px] md:h-[540px] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200 shadow-card group">
        <Image
          src={activeImage.url}
          alt={activeImage.alt || propertyName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 75vw"
          className="object-cover object-center transition-all duration-500 group-hover:scale-[1.02]"
        />

        {/* Gradient Mask for Caption & Badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          {activeImage.category && (
            <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm">
              {categoryLabels[activeImage.category] || activeImage.category}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-black/60 text-white/90 backdrop-blur-sm">
            {selectedIndex + 1} of {images.length}
          </span>
        </div>

        {/* Fullscreen Button */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/90 hover:bg-white text-charcoal shadow-card backdrop-blur-sm transition-transform duration-200 hover:scale-105"
          aria-label="Open Fullscreen Gallery"
          title="View Fullscreen"
        >
          <Maximize2 className="w-4 h-4 text-forest-900" />
        </button>

        {/* Previous & Next Control Arrows on Main Viewer */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-charcoal shadow-card flex items-center justify-center transition-transform duration-150 hover:scale-110"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5 text-charcoal" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-charcoal shadow-card flex items-center justify-center transition-transform duration-150 hover:scale-110"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5 text-charcoal" />
            </button>
          </>
        )}

        {/* Image Caption Banner */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-sm font-medium text-white/95 drop-shadow line-clamp-2">
            {activeImage.caption || activeImage.alt}
          </p>
        </div>
      </div>

      {/* Thumbnail Navigation Strip */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-forest-700" />
            <span>Property Gallery ({images.length} High-Resolution Views)</span>
          </span>
          <span className="text-xs text-charcoal-subtle hidden sm:inline">
            Click thumbnail to view
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 sm:gap-3">
          {images.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={`relative h-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all duration-200 group ${
                  isSelected
                    ? 'border-forest-900 ring-2 ring-forest-900/20 shadow-sm scale-100'
                    : 'border-transparent opacity-70 hover:opacity-100 hover:border-gray-300'
                }`}
                aria-label={`View photo ${idx + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt || `Property view ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 25vw, 16vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-200"
                />
                {img.category && (
                  <span className="absolute bottom-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-black/60 text-white font-medium backdrop-blur-xs hidden sm:inline">
                    {categoryLabels[img.category]?.split(' ')[0]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200">
          {/* Lightbox Header Bar */}
          <div className="flex items-center justify-between text-white z-10 max-w-7xl mx-auto w-full">
            <div>
              <h4 className="text-sm sm:text-base font-semibold text-white/90 line-clamp-1">
                {propertyName}
              </h4>
              <span className="text-xs text-gray-400">
                Photo {selectedIndex + 1} of {images.length}
              </span>
            </div>

            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Main Stage */}
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full">
            <div className="relative w-full h-full max-h-[75vh]">
              <Image
                src={activeImage.url}
                alt={activeImage.alt || propertyName}
                fill
                priority
                sizes="100vw"
                className="object-contain object-center"
              />
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-transform hover:scale-110"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-transform hover:scale-110"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Lightbox Caption & Thumbnails */}
          <div className="max-w-4xl mx-auto w-full text-center z-10">
            <p className="text-xs sm:text-sm text-gray-300 font-medium mb-3">
              {activeImage.caption || activeImage.alt}
            </p>

            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedIndex(i)}
                  className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    i === selectedIndex
                      ? 'border-emerald-400 scale-105'
                      : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                  aria-label={`Thumbnail ${i + 1}`}
                >
                  <Image
                    src={img.url}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
