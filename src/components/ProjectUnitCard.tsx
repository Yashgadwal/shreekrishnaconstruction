'use client';

import React from 'react';
import Image from 'next/image';
import { ProjectUnit } from '@/types/project';
import {
  MapPin,
  Ruler,
  Maximize2,
  PhoneCall,
  Tag,
  CheckCircle2,
} from 'lucide-react';

interface ProjectUnitCardProps {
  unit: ProjectUnit;
  projectName: string;
  onEnquire: (unit: ProjectUnit) => void;
}

export default function ProjectUnitCard({
  unit,
  projectName,
  onEnquire,
}: ProjectUnitCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-subtle hover:shadow-card hover:border-forest-900/30 transition-all duration-200 flex flex-col h-full">
      {/* Unit Image */}
      <div
        className={`relative h-44 w-full overflow-hidden border-b border-gray-100 ${
          unit.imageFit === 'contain' ? 'bg-surface-muted' : 'bg-gray-100'
        }`}
      >
        <Image
          src={unit.image}
          alt={`${unit.title} – ${projectName}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`${
            unit.imageFit === 'contain' ? 'object-contain p-1.5' : 'object-cover object-center'
          } group-hover:scale-[1.03] transition-transform duration-300`}
        />
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 text-forest-900 shadow-sm backdrop-blur-sm border border-gray-100">
            {unit.propertyType}
          </span>
        </div>
        {unit.availability && (
          <div className="absolute top-2.5 right-2.5">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-forest-900 text-white shadow-sm inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-300" />
              {unit.availability}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-base font-bold text-charcoal group-hover:text-forest-900 transition-colors mb-1">
            {unit.title}
          </h4>

          <div className="flex items-start gap-1.5 text-[11px] text-charcoal-subtle mb-3">
            <MapPin className="w-3.5 h-3.5 text-forest-700 flex-shrink-0 mt-0.5" />
            <span className="line-clamp-1">{unit.location}</span>
          </div>

          <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-2 mb-4">
            {unit.description}
          </p>

          {/* Specs Box (only shown when dimensions or area exist) */}
          {(unit.dimensions || unit.area) && (
            <div className="space-y-2 p-3 rounded-xl bg-surface-muted border border-gray-100 mb-4 text-xs">
              {unit.area && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-charcoal-subtle flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-forest-700" />
                    <span>Area</span>
                  </span>
                  <span className="font-semibold text-charcoal text-right">
                    {unit.area}
                  </span>
                </div>
              )}

              {unit.dimensions && (
                <div className="flex items-start justify-between gap-2">
                  <span className="text-charcoal-subtle flex items-center gap-1.5 flex-shrink-0">
                    <Ruler className="w-3.5 h-3.5 text-forest-700" />
                    <span>Dimensions</span>
                  </span>
                  <span className="font-semibold text-charcoal text-right">
                    {unit.dimensions}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Price or Enquire for Price Button */}
        <div className="pt-3 border-t border-gray-100">
          {unit.price ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-forest-900">
                <Tag className="w-3.5 h-3.5 text-forest-700" />
                <span>{unit.price}</span>
              </div>
              <button
                onClick={() => onEnquire(unit)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
              >
                Enquire
              </button>
            </div>
          ) : (
            <button
              onClick={() => onEnquire(unit)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold text-white bg-forest-900 hover:bg-forest-950 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-200" />
              <span>Enquire for Price</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
