console.log("PAGE RENDERED");
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Building2, TrendingUp, Shield, Users, Star,
  MapPin, Search, Filter, ChevronRight, Award, Zap,
  BarChart3, Globe, CheckCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PropertyCard } from '@/components/properties/PropertyCard';
import { AdvisorCard } from '@/components/advisors/AdvisorCard';
import { MOCK_PROPERTIES, MOCK_AGENTS, STATS, MOCK_MARKET_INSIGHTS } from '@/lib/mock-data';
import { formatCurrency, formatNumber } from '@/lib/utils';

const PROPERTY_TYPES = [
  { type: 'RESIDENTIAL', label: 'Residential', icon: '🏠', count: 1240, description: 'Apartments, villas & homes' },
  { type: 'COMMERCIAL', label: 'Commercial', icon: '🏢', count: 684, description: 'Offices & retail spaces' },
  { type: 'LAND', label: 'Land', icon: '🌿', count: 537, description: 'Plots & agricultural land' },
  { type: 'INDUSTRIAL', label: 'Industrial', icon: '🏭', count: 386, description: 'Warehouses & factories' },
];

const WHY_Ottera = [
  {
    icon: Shield,
    title: 'RERA Verified',
    description: 'Every listing is RERA compliant and legally verified by our expert team.',
  },
  {
    icon: BarChart3,
    title: 'AI-Powered ROI',
    description: 'Get investment scores, ROI projections and appreciation forecasts instantly.',
  },
  {
    icon: Users,
    title: 'Expert Advisors',
    description: 'Connect with 200+ certified real estate advisors and legal consultants.',
  },
  {
    icon: Globe,
    title: '48 Cities',
    description: 'Pan-India coverage across tier 1, 2 and 3 cities with local expertise.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Rahul Garg',
    role: 'Serial Investor',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    text: 'Ottera City\'s investment insights helped me identify a commercial property in Bangalore that yielded 18% ROI. The advisor I connected with was phenomenal.',
    rating: 5,
    investment: '₹2.4 Cr portfolio',
  },
  {
    name: 'Sneha Patel',
    role: 'First-time Buyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    text: 'As a first-time buyer, I was overwhelmed. Ottera City\'s advisor guided me through every step and helped me find the perfect 3BHK within my budget.',
    rating: 5,
    investment: '₹98L home',
  },
  {
    name: 'Kiran Kumar',
    role: 'NRI Investor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    text: 'Managing Indian real estate from Dubai was my biggest challenge. Ottera City made it seamless — from discovery to documentation, everything digital.',
    rating: 5,
    investment: '₹5.2 Cr NRI portfolio',
  },
];

export default function HomePage() {
  const featuredProperties = MOCK_PROPERTIES.filter((p) => p.isFeatured).slice(0, 6);
  const bestInvestments = MOCK_PROPERTIES.filter((p) => p.investmentMetrics.isBestInvestment).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative min-h-screen bg-slate-950 flex items-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop"
              alt="City skyline"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-slate-950/80 to-slate-950" />
            {/* Radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-gold-500/5 rounded-full blur-3xl" />
          </div>

          {/* Floating property cards — decorative */}
          <div className="absolute right-8 top-32 w-64 glass-dark rounded-2xl p-4 hidden xl:block animate-float">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <p className="text-xs text-white/40">Best ROI This Week</p>
                <p className="text-sm font-semibold text-white">BKC Penthouse</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xl font-display font-bold text-gold-400">₹4.5 Cr</span>
              <span className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> 12.4%
              </span>
            </div>
          </div>

          <div className="absolute left-8 bottom-40 w-56 glass-dark rounded-2xl p-4 hidden xl:block" style={{ animationDelay: '1s' }}>
            <p className="text-xs text-white/40 mb-2">Properties Sold Today</p>
            <p className="text-3xl font-display font-bold text-white">24</p>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex -space-x-1.5">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-5 h-5 rounded-full bg-gold-500/30 border border-gold-400/20" />
                ))}
              </div>
              <span className="text-xs text-white/40">investors today</span>
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
            <div className="max-w-4xl">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-gold-500/20 mb-8">
                <Zap className="w-3.5 h-3.5 text-gold-400" />
                <span className="text-xs font-semibold text-gold-400 uppercase tracking-widest">India's #1 Investment Platform</span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight mb-8">
                Invest in
                <br />
                <span className="text-gradient-gold italic">Real Estate</span>
                <br />
                Smarter.
              </h1>

              <p className="text-xl text-white/50 max-w-2xl leading-relaxed mb-12">
                Discover verified properties across India with AI-powered ROI insights. 
                From land to luxury penthouses — invest with confidence.
              </p>

              {/* Search bar */}
              <div className="flex flex-col sm:flex-row items-stretch gap-3 max-w-2xl mb-12">
                <div className="flex-1 flex items-center gap-3 glass border border-white/10 rounded-xl px-5 py-4">
                  <Search className="w-5 h-5 text-white/30 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search by city, area, property type..."
                    className="flex-1 bg-transparent text-white placeholder-white/30 text-sm focus:outline-none"
                  />
                </div>
                <Link
                  href="/properties"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold text-sm rounded-xl transition-colors shadow-lg shadow-gold-500/25"
                >
                  Search <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quick filters */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-white/30 mr-1">Popular:</span>
                {['Bangalore Villas', 'Mumbai Commercial', 'Hyderabad Plots', 'Delhi Office'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/properties?search=${tag}`}
                    className="px-3 py-1.5 glass border border-white/10 rounded-full text-xs text-white/50 hover:text-white hover:border-gold-400/40 transition-all"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-slate-950/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Properties Listed', value: formatNumber(STATS.totalProperties) },
                { label: 'Cities Covered', value: STATS.citiesCovered.toString() },
                { label: 'Happy Investors', value: formatNumber(STATS.happyInvestors) + '+' },
                { label: 'Portfolio Value', value: '₹850 Cr+' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-display text-3xl font-bold text-white mb-1">{value}</p>
                  <p className="text-xs text-white/30 uppercase tracking-widest">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROPERTY TYPES ────────────────────────────────── */}
        <section className="py-24 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-3">Browse by Category</p>
              <h2 className="font-display text-5xl font-bold text-slate-900 dark:text-white">
                Every Type of Property,
                <br />
                <span className="italic text-gold-500">One Platform</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {PROPERTY_TYPES.map(({ type, label, icon, count, description }) => (
                <Link
                  key={type}
                  href={`/properties?type=${type}`}
                  className="group relative bg-slate-50 dark:bg-slate-900 hover:bg-slate-900 dark:hover:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-white/5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-4xl mb-4">{icon}</div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white group-hover:text-white mb-1 transition-colors">
                    {label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-white/50 mb-4 transition-colors">
                    {description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-bold text-gold-500">{count.toLocaleString()}</span>
                    <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED PROPERTIES ───────────────────────────── */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-3">Curated Listings</p>
                <h2 className="font-display text-5xl font-bold text-slate-900 dark:text-white">
                  Featured Properties
                </h2>
              </div>
              <Link
                href="/properties"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
              >
                View all {STATS.totalProperties.toLocaleString()} listings <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-10 text-center md:hidden">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl"
              >
                View All Properties <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── BEST INVESTMENTS STRIP ────────────────────────── */}
        <section className="py-20 bg-slate-950 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-12">
              <div className="flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full">
                <Zap className="w-4 h-4 text-gold-400" />
                <span className="text-sm font-bold text-gold-400">Top Investment Picks</span>
              </div>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bestInvestments.map((property, i) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.id}`}
                  className="group relative glass-dark rounded-2xl p-6 hover:border-gold-500/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="font-mono text-5xl font-bold text-white/5 absolute top-4 right-4">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-xs text-white/30 mb-1">{property.type}</p>
                      <h3 className="font-display text-lg font-semibold text-white group-hover:text-gold-400 transition-colors line-clamp-2">
                        {property.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-white/30 mb-4">
                    <MapPin className="w-3 h-3" />
                    {property.location.city}
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-white/30 mb-1">ROI</p>
                      <p className="text-lg font-display font-bold text-emerald-400">
                        {property.investmentMetrics.roi}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-white/30 mb-1">Grade</p>
                      <p className="text-lg font-display font-bold text-gold-400">
                        {property.investmentMetrics.investmentTag}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-white/30 mb-1">Price</p>
                      <p className="text-lg font-display font-bold text-white">
                        {formatCurrency(property.price, true)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 flex-1 bg-white/5 rounded-full w-24">
                        <div
                          className="h-1.5 bg-gold-500 rounded-full"
                          style={{ width: `${property.investmentMetrics.roi * 4}%` }}
                        />
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gold-500/30 text-gold-400 text-sm font-semibold rounded-xl hover:bg-gold-500/10 transition-all"
              >
                <BarChart3 className="w-4 h-4" /> View Full Investment Analysis
              </Link>
            </div>
          </div>
        </section>

        {/* ── WHY Ottera ────────────────────────────────────── */}
        <section className="py-24 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-4">Why Choose Us</p>
                <h2 className="font-display text-5xl font-bold text-slate-900 dark:text-white mb-6">
                  The Smarter Way to
                  <br />
                  <span className="italic text-gold-500">Invest in Property</span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-10">
                  We combine deep market intelligence, verified listings and expert human advisors to give you a complete investment edge.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {WHY_Ottera.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-white/5">
                      <div className="w-10 h-10 bg-gold-50 dark:bg-gold-500/10 rounded-xl flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-gold-600 dark:text-gold-400" />
                      </div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">{title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop"
                    alt="Investment analytics"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-2xl border border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="w-5 h-5 text-gold-500" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">Portfolio Return</span>
                  </div>
                  <p className="font-display text-4xl font-bold text-emerald-500">+24.6%</p>
                  <p className="text-xs text-slate-400 mt-1">Avg. investor return in 2024</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── ADVISORS ──────────────────────────────────────── */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-3">Expert Team</p>
                <h2 className="font-display text-5xl font-bold text-slate-900 dark:text-white">
                  Your Investment Advisors
                </h2>
              </div>
              <Link
                href="/advisors"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
              >
                All 200+ advisors <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {MOCK_AGENTS.map((advisor) => (
                <AdvisorCard key={advisor.id} advisor={advisor} />
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="py-24 bg-slate-950 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-3">Social Proof</p>
              <h2 className="font-display text-5xl font-bold text-white">
                Investors Love <span className="italic text-gold-400">Ottera City</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map(({ name, role, avatar, text, rating, investment }) => (
                <div key={name} className="glass-dark rounded-2xl p-8">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>

                  <p className="text-white/60 text-sm leading-relaxed mb-6">"{text}"</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src={avatar}
                        alt={name}
                        width={40}
                        height={40}
                        className="rounded-full ring-2 ring-gold-500/20"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">{name}</p>
                        <p className="text-xs text-white/30">{role}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-gold-400">{investment}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA SECTION ───────────────────────────────────── */}
        <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-gold-500/5 via-transparent to-transparent" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-4">Start Investing Today</p>
            <h2 className="font-display text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Your Next Best Investment
              <br />
              <span className="italic text-gold-500">Starts Here</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
              Join 12,500+ investors who trust Ottera City to find, evaluate and invest in the right properties.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/properties"
                className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg"
              >
                Browse Properties
              </Link>
              <Link
                href="/advisors"
                className="px-8 py-4 border-2 border-gold-500 text-gold-600 dark:text-gold-400 font-bold rounded-xl hover:bg-gold-500/10 transition-colors"
              >
                Talk to an Advisor
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 flex-wrap">
              {['RERA Compliant', 'Zero Hidden Fees', '100% Verified Listings'].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
