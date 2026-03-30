'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, TrendingUp, Star, Eye, ArrowRight, Zap } from 'lucide-react';
import { cn, formatCurrency, formatArea, getPropertyTypeColor } from '@/lib/utils';
import type { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
}

export function PropertyCard({ property, className, variant = 'default' }: PropertyCardProps) {
  const {
    id, title, location, price, type, listingType, area,
    bedrooms, images, investmentMetrics, isFeatured, status, views,
  } = property;

  const primaryImage = images.find((i) => i.isPrimary) || images[0];

  return (
    <Link
      href={`/properties/${id}`}
      className={cn(
        'group block bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-white/5',
        'shadow-sm hover:shadow-xl dark:hover:shadow-black/30 transition-all duration-400',
        'hover:-translate-y-1',
        className,
      )}
    >
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800">
        {primaryImage && (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt ?? 'Property image'}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        {/* Badges top */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={cn('px-2.5 py-1 rounded-full text-xs font-semibold', getPropertyTypeColor(type))}>
            {type}
          </span>
          {investmentMetrics.isBestInvestment && (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-gold-500 text-slate-950 rounded-full text-xs font-bold shadow-lg">
              <Zap className="w-3 h-3" /> Best ROI
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.preventDefault(); }}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center glass rounded-full text-white/70 hover:text-red-400 hover:bg-red-400/10 transition-all"
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Status badge */}
        {status !== 'AVAILABLE' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold text-sm">
              {status}
            </span>
          </div>
        )}

        {/* ROI bottom */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div className="flex items-center gap-1.5 glass rounded-lg px-2.5 py-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-xs font-semibold text-white">
              {investmentMetrics.roi}% ROI
            </span>
          </div>
          <div className="flex items-center gap-1 text-white/60 text-xs">
            <Eye className="w-3 h-3" />
            {/* {views.toLocaleString()} */}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{location.city}, {location.state}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white leading-tight mb-3 line-clamp-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
          {title}
        </h3>

        {/* Details row */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">{formatArea(area)}</span>
          {bedrooms && (
            <>
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="text-xs text-slate-500 dark:text-slate-400">{bedrooms} BHK</span>
            </>
          )}
          <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{listingType}</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/5">
          <div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">
              {listingType === 'RENT' ? 'Monthly Rent' : listingType === 'LEASE' ? 'Lease Value' : 'Sale Price'}
            </p>
            <p className="text-xl font-display font-bold text-slate-900 dark:text-white">
              {formatCurrency(price, true)}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-gold-600 dark:text-gold-400 group-hover:gap-2 transition-all">
            View <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
