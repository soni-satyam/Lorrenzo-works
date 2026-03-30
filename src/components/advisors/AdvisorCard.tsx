'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, CheckCircle, MessageCircle, Calendar, Globe } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import type { Agent } from '@/types';

interface AdvisorCardProps {
  advisor: Agent;
  className?: string;
}

const SPECIALTY_LABELS: Record<string, string> = {
  RESIDENTIAL: 'Residential',
  COMMERCIAL: 'Commercial',
  LAND: 'Land',
  INDUSTRIAL: 'Industrial',
  INVESTMENT: 'Investment',
  LEGAL: 'Legal',
};

export function AdvisorCard({ advisor, className }: AdvisorCardProps) {
  const {
    id, name, avatar, specialty, experience, rating, reviewCount,
    bio, propertiesSold, languages, isVerified,
  } = advisor;

  return (
    <div className={cn(
      'group bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5',
      'shadow-sm hover:shadow-xl dark:hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden',
      className,
    )}>
      {/* Top accent */}
      <div className="h-1 w-full bg-linear-to-r from-gold-400 via-gold-500 to-gold-600" />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {avatar ? (
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 ring-2 ring-gold-500/20">
              <Image src={avatar} alt={name} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-xl bg-linear-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0">
              <span className="font-display text-xl font-bold text-slate-950">{getInitials(name)}</span>
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white truncate">{name}</h3>
              {isVerified && (
                <CheckCircle className="w-4 h-4 text-gold-500 shrink-0" />
              )}
            </div>

            <div className="flex items-center gap-1.5 mb-2">
              <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{rating}</span>
              <span className="text-xs text-slate-400">({reviewCount} reviews)</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">{experience} years experience</p>
          </div>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {specialty.slice(0, 3).map((s) => (
            <span key={s} className="px-2.5 py-1 bg-gold-50 dark:bg-gold-500/10 text-gold-700 dark:text-gold-400 text-xs font-medium rounded-full">
              {SPECIALTY_LABELS[s] || s}
            </span>
          ))}
        </div>

        {/* Bio */}
        {bio && (
          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">{bio}</p>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 text-center">
            <p className="text-lg font-display font-bold text-slate-900 dark:text-white">{propertiesSold}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Deals Closed</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{languages.slice(0, 2).join(', ')}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-2">
          <Link
            href={`/advisors/${id}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Book Session
          </Link>
          <button className="w-10 h-10 flex items-center justify-center border border-slate-200 dark:border-white/10 rounded-xl text-slate-500 dark:text-slate-400 hover:border-gold-400 hover:text-gold-600 dark:hover:text-gold-400 transition-all">
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
