import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyGallery from '@/components/PropertyGallery';
import PropertyDetails from '@/components/PropertyDetails';
import PropertyMap from '@/components/PropertyMap';
import PropertyCard from '@/components/PropertyCard';
import PlotCalculator from '@/components/PlotCalculator';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import {
  SAMPLE_PROPERTIES,
  getPropertyBySlug,
  getRelatedProperties,
} from '@/data/properties';
import {
  MapPin,
  ChevronRight,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface PropertyPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SAMPLE_PROPERTIES.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const property = getPropertyBySlug(params.slug);
  if (!property) {
    return {
      title: 'Property Not Found | Shree Krishna Construction',
    };
  }

  return {
    title: `${property.name} | Shree Krishna Construction Ujjain`,
    description: `${property.name} located in ${property.location}. ${property.priceFormatted}, ${property.areaSqFt} Sq. Ft. ${property.plotDimensions}. Discover plots in Ujjain with Shree Krishna Construction.`,
    keywords: [
      property.name,
      property.location,
      'Plots in Ujjain',
      'Shree Krishna Construction',
      property.type,
      'Real Estate Ujjain',
    ],
  };
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  const property = getPropertyBySlug(params.slug);

  if (!property) {
    notFound();
  }

  const relatedProperties = getRelatedProperties(property.id, 3);

  return (
    <div className="min-h-screen bg-white text-charcoal flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Breadcrumb Navigation & Top Action Bar */}
        <div className="bg-surface-muted border-b border-gray-100 py-3.5 mb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-xs text-charcoal-subtle overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-forest-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <Link href="/#properties" className="hover:text-forest-900 transition-colors">
                Properties
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span className="text-charcoal font-semibold truncate max-w-xs sm:max-w-md">
                {property.name}
              </span>
            </nav>

            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded bg-white border border-gray-200 text-charcoal font-mono">
                Ref: {property.id.toUpperCase()}
              </span>
              <span className="px-2.5 py-1 rounded bg-forest-50 border border-forest-200 text-forest-900 font-semibold">
                {property.status}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Sample Listing Disclaimer Banner */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-amber-950 text-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-800 flex-shrink-0" />
              <span>
                <strong>Illustrative Sample Listing:</strong> This entry is sample illustrative data for portfolio presentation. For actual verified plots, connect directly with our office.
              </span>
            </div>
            <a
              href="tel:9575131552"
              className="hidden md:inline-flex text-xs font-semibold text-amber-900 underline whitespace-nowrap"
            >
              Contact Office
            </a>
          </div>

          {/* Property Title & Price Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-100">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-900 text-white">
                  {property.type} Plot
                </span>
                {property.isCornerPlot && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-forest-950 flex items-center gap-1 border border-emerald-200">
                    <Compass className="w-3.5 h-3.5 text-forest-800" />
                    Corner Plot
                  </span>
                )}
                <span className="text-xs text-charcoal-subtle font-medium">
                  {property.facing}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-charcoal">
                {property.name}
              </h1>

              <div className="flex items-center gap-2 mt-2 text-sm text-charcoal-muted">
                <MapPin className="w-4 h-4 text-forest-700 flex-shrink-0" />
                <span>{property.location}</span>
                <span className="text-gray-300">•</span>
                <span>Ujjain, Madhya Pradesh</span>
              </div>
            </div>

            {/* Price Block */}
            <div className="flex flex-col md:items-end flex-shrink-0">
              <span className="text-xs uppercase font-semibold text-charcoal-subtle">
                Demand Price
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-forest-900">
                {property.priceFormatted}
              </div>
              <span className="text-xs font-medium text-charcoal-subtle mt-0.5">
                {property.pricePerSqFtFormatted} • {property.areaSqFt} Sq. Ft. Total
              </span>
            </div>
          </div>

          {/* Interactive Multi-View Image Gallery with Lightbox */}
          <PropertyGallery images={property.images} propertyName={property.name} />

          {/* Core Specifications, Description & Sticky Callback Card */}
          <PropertyDetails property={property} />

          {/* Interactive Plot Loan & EMI Calculator for this specific property */}
          <PlotCalculator initialPrice={property.price} />

          {/* Interactive Location Map & Landmark Distances */}
          <PropertyMap
            coordinates={property.coordinates}
            locationName={property.location}
            landmarks={property.landmarks}
          />

          {/* Related Recommended Properties */}
          {relatedProperties.length > 0 && (
            <div className="pt-10 border-t border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-forest-50 px-3 py-1 rounded-full border border-forest-100">
                    More Options
                  </span>
                  <h3 className="text-2xl font-bold text-charcoal mt-2">
                    Explore Similar Properties in Ujjain
                  </h3>
                </div>
                <Link
                  href="/#properties"
                  className="text-xs font-semibold text-forest-900 hover:text-forest-950 underline underline-offset-4"
                >
                  View All Listings
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {relatedProperties.map((rel) => (
                  <PropertyCard key={rel.id} property={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <StickyMobileCTA propertyName={property.name} />
    </div>
  );
}
