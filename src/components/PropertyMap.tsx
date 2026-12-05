'use client';

import React from 'react';
import { PropertyCoordinates, PropertyLandmark } from '@/types/property';
import { MapPin, Navigation, Landmark, Building, Train, Bus, ExternalLink } from 'lucide-react';

interface PropertyMapProps {
  coordinates: PropertyCoordinates;
  locationName: string;
  landmarks: PropertyLandmark[];
}

export default function PropertyMap({ coordinates, locationName, landmarks }: PropertyMapProps) {
  const { lat, lng } = coordinates;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.015}%2C${lat - 0.015}%2C${lng + 0.015}%2C${lat + 0.015}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const getLandmarkIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'rail':
        return <Train className="w-4 h-4 text-forest-700" />;
      case 'transit':
      case 'highway':
        return <Bus className="w-4 h-4 text-forest-700" />;
      case 'heritage':
        return <Landmark className="w-4 h-4 text-amber-700" />;
      default:
        return <Building className="w-4 h-4 text-forest-700" />;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-subtle p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-100">
        <div>
          <h3 className="text-lg font-bold text-charcoal flex items-center gap-2">
            <MapPin className="w-5 h-5 text-forest-900" />
            <span>Location & Proximity</span>
          </h3>
          <p className="text-xs text-charcoal-subtle mt-0.5">
            Actual geographical coordinates in {locationName}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-surface-muted border border-gray-200 text-charcoal-muted">
            {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
          </span>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900 hover:text-forest-950 underline decoration-forest-900/30 underline-offset-4"
          >
            <span>Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive Map Frame */}
      <div className="relative w-full h-[280px] sm:h-[340px] rounded-xl overflow-hidden border border-gray-200 my-5 bg-gray-100">
        <iframe
          title={`Map view for ${locationName}`}
          src={mapUrl}
          className="w-full h-full border-0"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm text-xs font-medium text-charcoal flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-forest-600 animate-ping" />
          <span>Plot Location: {locationName}</span>
        </div>
      </div>

      {/* Verified Nearby Landmarks Grid */}
      <div className="pt-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mb-3 flex items-center gap-1.5">
          <Navigation className="w-3.5 h-3.5 text-forest-700" />
          <span>Verified Nearby Landmarks & Transit Distances</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {landmarks.map((landmark, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-surface-muted/60 hover:bg-surface-muted transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center border border-gray-200 flex-shrink-0 shadow-xs">
                  {getLandmarkIcon(landmark.type)}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-charcoal truncate">
                    {landmark.name}
                  </span>
                  <span className="text-[10px] text-charcoal-subtle uppercase">
                    {landmark.type}
                  </span>
                </div>
              </div>

              <span className="text-xs font-bold text-forest-900 bg-forest-50 px-2 py-0.5 rounded border border-forest-100 flex-shrink-0 ml-2">
                {landmark.distance}
              </span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-charcoal-subtle mt-4">
          Note: Distances are approximate driving and access route distances calculated from the property entrance.
        </p>
      </div>
    </div>
  );
}
