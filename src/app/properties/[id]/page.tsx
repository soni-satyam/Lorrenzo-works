'use client';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin, Maximize2, BedDouble, Bath, Building2, CalendarDays,
  TrendingUp, Award, Zap, Shield, Share2, Heart, ArrowLeft,
  Phone, MessageCircle, CheckCircle, Eye, Clock, BarChart3,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import {
  formatCurrency, formatArea, getPropertyTypeColor,
  getInvestmentGradeColor, cn, timeAgo,
} from '@/lib/utils';

import { useParams } from 'next/navigation';
export default function PropertyDetailPage() {
  const params = useParams();
  const id  = params.id as string;

  const property = MOCK_PROPERTIES.find((p) => p.id === id);
  if (!property) {
  return <div className="p-10">Property not found</div>;
}

  const {
    title, description, type, status, listingType, price, pricePerSqft,
    area, bedrooms, bathrooms, yearBuilt, location, images, amenities,
    agent, investmentMetrics, createdAt,
  } = property;

  // Safe access — views and tags may be optional on the Property type
  const views = (property as any).views as number | undefined;
  const tags = (property as any).tags as string[] | undefined;

  const primaryImage = images.find((i) => i.isPrimary) || images[0];

  return (
    <>
      <Navbar />
      <main className="pt-20 bg-slate-50 dark:bg-slate-950 min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-700 dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-slate-700 dark:hover:text-white">Properties</Link>
            <span>/</span>
            <span className="text-slate-700 dark:text-white line-clamp-1">{title}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to listings
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                {primaryImage && (
                  <Image src={primaryImage.url} alt={primaryImage.alt || title} fill className="object-cover" priority />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className={cn('px-3 py-1.5 rounded-full text-xs font-bold', getPropertyTypeColor(type))}>
                    {type}
                  </span>
                  {investmentMetrics.isBestInvestment && (
                    <span className="flex items-center gap-1 px-3 py-1.5 bg-yellow-500 text-slate-950 rounded-full text-xs font-bold">
                      <Zap className="w-3 h-3" /> Best Investment
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="w-9 h-9 bg-black/30 backdrop-blur-sm rounded-xl flex items-center justify-center text-white/70 hover:text-red-400 transition-all">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="w-9 h-9 bg-black/30 backdrop-blur-sm rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-all">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {views !== undefined && (
                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-lg px-3 py-1.5">
                    <Eye className="w-3.5 h-3.5 text-white/60" />
                    <span className="text-xs text-white/60">{views.toLocaleString()} views</span>
                  </div>
                )}
              </div>

              {/* Header info */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5 p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                      <MapPin className="w-4 h-4" />
                      {location.address}, {location.city}, {location.state} – {location.pincode}
                    </div>
                    <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-3">
                      {title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5"><Maximize2 className="w-4 h-4" />{formatArea(area)}</div>
                      {bedrooms && <div className="flex items-center gap-1.5"><BedDouble className="w-4 h-4" />{bedrooms} BHK</div>}
                      {bathrooms && <div className="flex items-center gap-1.5"><Bath className="w-4 h-4" />{bathrooms} Bath</div>}
                      {yearBuilt && <div className="flex items-center gap-1.5"><CalendarDays className="w-4 h-4" />Built {yearBuilt}</div>}
                      <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{timeAgo(createdAt)}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-400 mb-1">
                      {listingType === 'RENT' ? 'Monthly Rent' : listingType === 'LEASE' ? 'Lease Value' : 'Sale Price'}
                    </p>
                    <p className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                      {formatCurrency(price, true)}
                    </p>
                    {pricePerSqft && (
                      <p className="text-xs text-slate-400 mt-1">₹{pricePerSqft.toLocaleString()}/sq.ft</p>
                    )}
                  </div>
                </div>

                {/* Tags — only rendered if they exist on the property */}
                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag: string) => (
                      <span key={tag} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5 p-6">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-4">About this Property</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
              </div>

              {/* Amenities */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5 p-6">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-4">Amenities & Features</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {amenities.map((amenity, i: number) => {
                    // amenity can be a string or a PropertyAmenity object
                    const label = typeof amenity === 'string' ? amenity : (amenity as any).name ?? String(amenity);
                    return (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        {label}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Investment Metrics */}
              <div className="bg-slate-950 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="w-5 h-5 text-yellow-400" />
                  <h2 className="font-display text-xl font-semibold text-white">Investment Analysis</h2>
                  {/* investmentTag replaces investmentGrade per the actual type */}
                  {investmentMetrics.investmentTag && (
                    <span className={cn('ml-auto text-2xl font-display font-bold', getInvestmentGradeColor(investmentMetrics.investmentTag))}>
                      {investmentMetrics.investmentTag}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    // Use the fields that actually exist on InvestmentMetrics
                    investmentMetrics.roi !== undefined
                      ? { label: 'Est. Annual ROI', value: `${investmentMetrics.roi}%`, color: 'text-emerald-400' }
                      : null,
                    investmentMetrics.appreciationRate !== undefined
                      ? { label: 'Price Appreciation', value: `${investmentMetrics.appreciationRate}% p.a.`, color: 'text-blue-400' }
                      : null,
                    investmentMetrics.rentalYield !== undefined
                      ? { label: 'Rental Yield', value: `${investmentMetrics.rentalYield}% p.a.`, color: 'text-purple-400' }
                      : null,
                    investmentMetrics.breakEvenYears !== undefined
                      ? { label: 'Break-Even', value: `${investmentMetrics.breakEvenYears} Years`, color: 'text-yellow-400' }
                      : null,
                  ].filter(Boolean).map((metric) => {
                    const { label, value, color } = metric!;
                    return (
                      <div key={label} className="bg-white/5 rounded-xl p-4 text-center">
                        <p className={cn('text-2xl font-display font-bold mb-1', color)}>{value}</p>
                        <p className="text-xs text-white/40">{label}</p>
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs text-white/20 mt-4">
                  * Investment metrics are estimates based on current market trends. Consult an advisor before investing.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-5">
              {/* Agent card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5 p-6 sticky top-24">
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm mb-4 uppercase tracking-wide">Listed By</h3>

                <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100 dark:border-white/5">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700">
                    {agent.avatar && (
                      <Image src={agent.avatar} alt={agent.name} fill className="object-cover" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">{agent.name}</p>
                      {agent.isVerified && <CheckCircle className="w-4 h-4 text-yellow-500" />}
                    </div>
                    <p className="text-xs text-slate-400">{agent.experience} yrs experience</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 dark:bg-yellow-500 text-white dark:text-slate-950 font-semibold rounded-xl hover:opacity-90 transition-opacity"
                  >
                    <Phone className="w-4 h-4" />
                    Call Agent
                  </a>
                  <button className="flex items-center justify-center gap-2 w-full py-3 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    Send Message
                  </button>
                  <Link
                    href="/advisors"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-yellow-500/30 text-yellow-600 dark:text-yellow-400 font-medium rounded-xl hover:bg-yellow-50 dark:hover:bg-yellow-500/10 transition-colors"
                  >
                    Book Site Visit
                  </Link>
                </div>

                {/* Payment note */}
                <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <Shield className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Booking & payment integration coming soon. Contact the agent directly to proceed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}