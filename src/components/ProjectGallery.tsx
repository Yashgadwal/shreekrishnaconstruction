'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ProjectImage, ProjectVideo } from '@/types/project';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Image as ImageIcon,
  Video,
} from 'lucide-react';

interface ProjectGalleryProps {
  images: ProjectImage[];
  videos?: ProjectVideo[];
  projectName: string;
}

export default function ProjectGallery({
  images,
  videos = [],
  projectName,
}: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeImage = images[selectedIndex] || images[0];

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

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
    '3d-render': '3D Perspective',
    '2d-plan': '2D Site Plan',
    elevation: 'Front Elevation',
    'master-plan': 'Master Plan',
    schedule: 'Area Schedule',
  };

  if (!activeImage) return null;

  const useContain = activeImage.fit === 'contain';

  return (
    <div className="space-y-8">
      {/* Image Gallery */}
      <div className="w-full">
        <div
          className={`relative w-full h-[360px] sm:h-[480px] md:h-[560px] rounded-3xl overflow-hidden border border-gray-200 shadow-card group ${
            useContain ? 'bg-surface-muted' : 'bg-gray-900'
          }`}
        >
          <Image
            src={activeImage.url}
            alt={activeImage.alt || projectName}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 80vw"
            className={`${
              useContain ? 'object-contain p-3 sm:p-5' : 'object-cover object-center'
            } transition-all duration-300`}
          />

          {!useContain && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
          )}

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm border border-gray-200/70">
              {categoryLabels[activeImage.category] || activeImage.category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-charcoal/80 text-white backdrop-blur-sm">
              {selectedIndex + 1} / {images.length}
            </span>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/95 hover:bg-white text-charcoal text-xs font-semibold shadow-card backdrop-blur-sm border border-gray-200/80 transition-transform duration-150 hover:scale-105 z-10"
            aria-label="Open Fullscreen Image Viewer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-forest-900" />
            <span className="hidden sm:inline">Expand Plan</span>
          </button>

          {/* Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-charcoal shadow-card border border-gray-200/80 flex items-center justify-center transition-transform duration-150 hover:scale-110 z-10"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-charcoal shadow-card border border-gray-200/80 flex items-center justify-center transition-transform duration-150 hover:scale-110 z-10"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Caption Banner */}
          <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
            <div className="inline-block max-w-2xl px-3.5 py-2 rounded-xl bg-charcoal/80 backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/10">
              {activeImage.caption}
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={`relative w-28 sm:w-32 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all bg-surface-muted ${
                  idx === selectedIndex
                    ? 'border-forest-900 ring-2 ring-forest-900/20 shadow-sm'
                    : 'border-gray-200 opacity-75 hover:opacity-100'
                }`}
                aria-label={`View image ${idx + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="128px"
                  className={img.fit === 'contain' ? 'object-contain p-1' : 'object-cover'}
                />
                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-charcoal/80 text-[10px] font-medium text-white">
                  {categoryLabels[img.category] || 'View'}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Project Videos (Rendered only when actual uploaded videos exist) */}
      {videos.length > 0 && (
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-subtle">
          <div className="flex items-center gap-2 mb-5">
            <Video className="w-5 h-5 text-forest-900" />
            <h3 className="text-lg font-bold text-charcoal">
              Project Videos & Walkthroughs
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map((vid, idx) => (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden border border-gray-200 bg-surface-muted"
              >
                <video
                  controls
                  preload="metadata"
                  poster={vid.poster}
                  className="w-full aspect-video bg-black"
                >
                  <source src={vid.url} />
                  Your browser does not support video playback.
                </video>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-charcoal">{vid.title}</h4>
                  {vid.description && (
                    <p className="text-xs text-charcoal-muted mt-1">{vid.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between text-white pb-4 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <ImageIcon className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-sm font-semibold">{projectName}</h4>
                <p className="text-xs text-white/70">
                  {selectedIndex + 1} of {images.length} — {activeImage.caption}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            className="relative flex-1 my-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[75vh] max-w-6xl">
              <Image
                src={activeImage.url}
                alt={activeImage.alt || projectName}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-md transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <div
            className="flex items-center justify-center gap-2 overflow-x-auto py-2"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                  idx === selectedIndex
                    ? 'border-emerald-400 scale-105'
                    : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <Image src={img.url} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
