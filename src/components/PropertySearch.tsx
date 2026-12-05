'use client';

import React from 'react';
import {
  Search,
  MapPin,
  Building,
  IndianRupee,
  Maximize2,
  RotateCcw,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ArrowUpDown,
  X,
  Compass
} from 'lucide-react';
import { PROPERTY_LOCATIONS, PROPERTY_TYPES, BUDGET_RANGES, AREA_RANGES } from '@/data/properties';
import { FilterState } from '@/types/property';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc' | 'area-asc';
export type ViewMode = 'grid' | 'list';

interface PropertySearchProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalMatches: number;
  totalProperties: number;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeSegment: string;
  setActiveSegment: (segment: string) => void;
}

export default function PropertySearch({
  filters,
  setFilters,
  totalMatches,
  totalProperties,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  activeSegment,
  setActiveSegment,
}: PropertySearchProps) {
  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, location: e.target.value }));
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, type: e.target.value }));
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, maxBudget: Number(e.target.value) }));
  };

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, minArea: Number(e.target.value) }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  const resetFilters = () => {
    setFilters({
      location: 'All Locations',
      type: 'All Types',
      maxBudget: 0,
      minArea: 0,
      status: 'All',
      searchQuery: '',
    });
    setActiveSegment('all');
  };

  const handleSegmentClick = (segment: string) => {
    setActiveSegment(segment);
    if (segment === 'all') {
      setFilters((prev) => ({ ...prev, type: 'All Types' }));
    } else if (segment === 'residential') {
      setFilters((prev) => ({ ...prev, type: 'Residential Plot' }));
    } else if (segment === 'commercial') {
      setFilters((prev) => ({ ...prev, type: 'Commercial Land' }));
    }
  };

  const hasActiveFilters =
    filters.location !== 'All Locations' ||
    filters.type !== 'All Types' ||
    filters.maxBudget !== 0 ||
    filters.minArea !== 0 ||
    filters.searchQuery.trim() !== '' ||
    activeSegment === 'corner';

  return (
    <div className="w-full bg-white rounded-3xl border border-gray-200 shadow-card p-5 sm:p-7 mb-10 transition-all">
      {/* Top Segmented Pill Bar + View Switcher */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-5 border-b border-gray-100">
        {/* Linear-style Segmented Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-surface-muted rounded-2xl border border-gray-200 overflow-x-auto max-w-full">
          <button
            onClick={() => handleSegmentClick('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeSegment === 'all' && filters.type === 'All Types'
                ? 'bg-white text-forest-900 shadow-subtle border border-gray-200/80'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            All Plots ({totalProperties})
          </button>

          <button
            onClick={() => handleSegmentClick('residential')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeSegment === 'residential' || filters.type === 'Residential Plot'
                ? 'bg-white text-forest-900 shadow-subtle border border-gray-200/80'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Residential (6)
          </button>

          <button
            onClick={() => handleSegmentClick('commercial')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeSegment === 'commercial' || filters.type === 'Commercial Land'
                ? 'bg-white text-forest-900 shadow-subtle border border-gray-200/80'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Commercial (2)
          </button>

          <button
            onClick={() => handleSegmentClick('corner')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeSegment === 'corner'
                ? 'bg-forest-900 text-white shadow-subtle'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <Compass className="w-3 h-3 text-emerald-300" />
            <span>Corner Plots Only</span>
          </button>
        </div>

        {/* View Mode Toggle + Sort Dropdown */}
        <div className="flex items-center justify-between sm:justify-end gap-3">
          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-forest-700 absolute left-3 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="pl-8 pr-7 py-2 bg-surface-muted hover:bg-white text-xs font-semibold text-charcoal border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 appearance-none cursor-pointer transition-colors"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Size: Largest First</option>
              <option value="area-asc">Size: Smallest First</option>
            </select>
          </div>

          {/* Grid vs List View Mode Toggle */}
          <div className="flex items-center p-1 bg-surface-muted rounded-xl border border-gray-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-forest-900 shadow-subtle'
                  : 'text-charcoal-subtle hover:text-charcoal'
              }`}
              title="Grid View"
              aria-label="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-forest-900 shadow-subtle'
                  : 'text-charcoal-subtle hover:text-charcoal'
              }`}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 py-5 border-b border-gray-100">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-charcoal-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by area, road, or keywords (e.g. Nanakheda, Indore Road, Corner, 40 Ft Road)..."
            value={filters.searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-surface-muted/40 text-sm text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 transition-colors"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-xs font-medium text-charcoal-subtle whitespace-nowrap">
            Showing <strong className="text-forest-900 font-semibold">{totalMatches}</strong> of{' '}
            {totalProperties} plots
          </span>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-muted hover:text-forest-900 px-3 py-2 rounded-xl border border-gray-200 hover:border-forest-900/40 hover:bg-forest-50 transition-colors"
            >
              <RotateCcw className="w-3 h-3 text-forest-700" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Selectors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
        {/* Location Dropdown */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-forest-700" />
            <span>Location Corridor</span>
          </label>
          <div className="relative">
            <select
              value={filters.location}
              onChange={handleLocationChange}
              className="w-full bg-surface-muted border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 appearance-none cursor-pointer pr-9 transition-colors"
            >
              {PROPERTY_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Property Type Dropdown */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-forest-700" />
            <span>Property Category</span>
          </label>
          <div className="relative">
            <select
              value={filters.type}
              onChange={handleTypeChange}
              className="w-full bg-surface-muted border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 appearance-none cursor-pointer pr-9 transition-colors"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Budget Dropdown */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-forest-700" />
            <span>Max Budget</span>
          </label>
          <div className="relative">
            <select
              value={filters.maxBudget}
              onChange={handleBudgetChange}
              className="w-full bg-surface-muted border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 appearance-none cursor-pointer pr-9 transition-colors"
            >
              {BUDGET_RANGES.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Plot Size Dropdown */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-subtle flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-forest-700" />
            <span>Minimum Area</span>
          </label>
          <div className="relative">
            <select
              value={filters.minArea}
              onChange={handleAreaChange}
              className="w-full bg-surface-muted border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-900/10 focus:border-forest-900 appearance-none cursor-pointer pr-9 transition-colors"
            >
              {AREA_RANGES.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Badges Strip */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-5 mt-5 border-t border-gray-100">
          <span className="text-[11px] font-semibold text-charcoal-subtle">
            Active Filters:
          </span>

          {filters.location !== 'All Locations' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted border border-gray-200 text-xs font-medium text-charcoal">
              <span>Location: {filters.location}</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, location: 'All Locations' }))}
                className="hover:text-forest-900"
                aria-label="Remove location filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.type !== 'All Types' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted border border-gray-200 text-xs font-medium text-charcoal">
              <span>Type: {filters.type}</span>
              <button
                onClick={() => {
                  setFilters((p) => ({ ...p, type: 'All Types' }));
                  setActiveSegment('all');
                }}
                className="hover:text-forest-900"
                aria-label="Remove type filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.maxBudget > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted border border-gray-200 text-xs font-medium text-charcoal">
              <span>Max: ₹{(filters.maxBudget / 100000).toFixed(0)} Lakhs</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, maxBudget: 0 }))}
                className="hover:text-forest-900"
                aria-label="Remove budget filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.minArea > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted border border-gray-200 text-xs font-medium text-charcoal">
              <span>Min Area: {filters.minArea} Sq. Ft.</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, minArea: 0 }))}
                className="hover:text-forest-900"
                aria-label="Remove area filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.searchQuery.trim() !== '' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted border border-gray-200 text-xs font-medium text-charcoal">
              <span>Keyword: &ldquo;{filters.searchQuery}&rdquo;</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, searchQuery: '' }))}
                className="hover:text-forest-900"
                aria-label="Remove search query"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {activeSegment === 'corner' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-forest-900 text-white text-xs font-medium">
              <span>Corner Plots Only</span>
              <button
                onClick={() => setActiveSegment('all')}
                className="hover:text-emerald-300"
                aria-label="Remove corner plot filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

