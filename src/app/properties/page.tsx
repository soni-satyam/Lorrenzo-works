'use client';

import { useState, useMemo } from 'react';
import {
  Search, X, Grid3X3, List, Zap,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import type { PropertyType, ListingType, PropertyFilters } from '@/types';

const PROPERTY_TYPES: { value: PropertyType | ''; label: string }[] = [
  { value: '', label: 'All Types' },
  { value: 'RESIDENTIAL', label: 'Residential' },
  { value: 'COMMERCIAL', label: 'Commercial' },
  { value: 'LAND', label: 'Land' },
  { value: 'INDUSTRIAL', label: 'Industrial' },
];

const LISTING_TYPES: { value: ListingType | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'SALE', label: 'For Sale' },
  { value: 'RENT', label: 'For Rent' },
  { value: 'LEASE', label: 'Lease' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'roi_desc', label: 'Highest ROI' },
];

const CITIES = ['All Cities', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Delhi NCR', 'Ahmedabad', 'Kolar', 'Tumkur'];

export default function PropertiesPage() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000000]);

  const filtered = useMemo(() => {
    return MOCK_PROPERTIES.filter((p) => {
      if (filters.type && p.type !== filters.type) return false;
      if (filters.listingType && p.listingType !== filters.listingType) return false;
      if (filters.city && filters.city !== 'All Cities' && p.location.city !== filters.city) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (filters.isBestInvestment && !p.investmentMetrics.isBestInvestment) return false;
      if (
        search &&
        !p.title.toLowerCase().includes(search.toLowerCase()) &&
        !p.location.city.toLowerCase().includes(search.toLowerCase())
      ) return false;
      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'roi_desc': {
          // Use `roi` if it exists, otherwise fall back to 0
          const aRoi = (a.investmentMetrics as any).roi ?? (a.investmentMetrics as any).estimatedRoi ?? 0;
          const bRoi = (b.investmentMetrics as any).roi ?? (b.investmentMetrics as any).estimatedRoi ?? 0;
          return bRoi - aRoi;
        }
        default: return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
  }, [filters, search, priceRange]);

  const setFilter = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value || undefined }));
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-slate-50 dark:bg-slate-950">
        {/* Page header */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="font-display text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Property Marketplace
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              {filtered.length} properties found across India
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {/* Search */}
            <div className="flex-1 min-w-64 flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search properties, cities..."
                className="flex-1 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              {search && (
                <button onClick={() => setSearch('')}>
                  <X className="w-3.5 h-3.5 text-slate-400" />
                </button>
              )}
            </div>

            {/* Type filter */}
            <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-1">
              {PROPERTY_TYPES.map(({ value, label }) => (
                <button
                  key={label}
                  onClick={() => setFilter('type', value as PropertyType)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                    filters.type === value || (!filters.type && value === '')
                      ? 'bg-slate-900 dark:bg-yellow-500 text-white dark:text-slate-950'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* City */}
            <select
              value={filters.city || 'All Cities'}
              onChange={(e) => setFilter('city', e.target.value === 'All Cities' ? undefined : e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-yellow-500"
            >
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>

            {/* Listing type */}
            <select
              value={filters.listingType || ''}
              onChange={(e) => setFilter('listingType', e.target.value as ListingType)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-yellow-500"
            >
              {LISTING_TYPES.map(({ value, label }) => <option key={label} value={value}>{label}</option>)}
            </select>

            {/* Best ROI toggle */}
            <button
              onClick={() => setFilter('isBestInvestment', !filters.isBestInvestment)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all',
                filters.isBestInvestment
                  ? 'bg-yellow-500 border-yellow-500 text-slate-950'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400',
              )}
            >
              <Zap className="w-4 h-4" />
              Best ROI
            </button>

            {/* Sort */}
            <select
              value={filters.sortBy || 'newest'}
              onChange={(e) => setFilter('sortBy', e.target.value as PropertyFilters['sortBy'])}
              className="ml-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              {SORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>

            {/* View toggle */}
            <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-1">
              <button
                onClick={() => setView('grid')}
                className={cn('p-2 rounded-lg transition-all', view === 'grid' ? 'bg-slate-900 dark:bg-yellow-500 text-white dark:text-slate-950' : 'text-slate-400')}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('list')}
                className={cn('p-2 rounded-lg transition-all', view === 'list' ? 'bg-slate-900 dark:bg-yellow-500 text-white dark:text-slate-950' : 'text-slate-400')}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active filters */}
          {(filters.type || filters.listingType || filters.isBestInvestment || search) && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs text-slate-400">Active filters:</span>
              {filters.type && (
                <span className="flex items-center gap-1 px-3 py-1 bg-slate-200 dark:bg-white/10 rounded-full text-xs font-medium text-slate-700 dark:text-white">
                  {filters.type}
                  <button onClick={() => setFilter('type', undefined)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {filters.listingType && (
                <span className="flex items-center gap-1 px-3 py-1 bg-slate-200 dark:bg-white/10 rounded-full text-xs font-medium text-slate-700 dark:text-white">
                  {filters.listingType}
                  <button onClick={() => setFilter('listingType', undefined)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {filters.isBestInvestment && (
                <span className="flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-500/20 rounded-full text-xs font-medium text-yellow-700 dark:text-yellow-400">
                  Best ROI
                  <button onClick={() => setFilter('isBestInvestment', undefined)}><X className="w-3 h-3" /></button>
                </span>
              )}
              <button
                onClick={() => { setFilters({}); setSearch(''); }}
                className="text-xs text-red-500 hover:text-red-700 ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <div className="text-5xl mb-4">🏘️</div>
              <h3 className="font-display text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                No properties found
              </h3>
              <p className="text-slate-500 dark:text-slate-500">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className={cn(
              'grid gap-6',
              view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1',
            )}>
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}