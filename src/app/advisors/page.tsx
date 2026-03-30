import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AdvisorCard } from '@/components/advisors/AdvisorCard';
import { MOCK_AGENTS } from '@/lib/mock-data';
import { Users, Award, Clock, Globe } from 'lucide-react';

const STATS = [
  { icon: Users, value: '200+', label: 'Certified Advisors' },
  { icon: Award, value: '4.8★', label: 'Average Rating' },
  { icon: Clock, value: '< 2hrs', label: 'Avg. Response Time' },
  { icon: Globe, value: '48', label: 'Cities Covered' },
];

const SPECIALTIES = [
  'All', 'Residential', 'Commercial', 'Land', 'Industrial', 'Investment', 'Legal',
];

export default function AdvisorsPage() {
  const advisors = [...MOCK_AGENTS, ...MOCK_AGENTS]; // expand for demo

  return (
    <>
      <Navbar />
      <main className="pt-20 bg-slate-50 dark:bg-slate-950 min-h-screen">
        {/* Hero */}
        <section className="bg-slate-950 py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-gold-500/5 via-transparent to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest mb-4">Expert Guidance</p>
              <h1 className="font-display text-5xl font-bold text-white mb-4">
                Connect with India's Best
                <br />
                <span className="italic text-gold-400">Real Estate Advisors</span>
              </h1>
              <p className="text-white/50 text-lg leading-relaxed">
                Get personalised investment guidance from certified advisors specialising in every asset class.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={label} className="glass-dark rounded-2xl p-5 text-center">
                  <Icon className="w-5 h-5 text-gold-400 mx-auto mb-2" />
                  <p className="font-display text-3xl font-bold text-white mb-1">{value}</p>
                  <p className="text-xs text-white/30">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filters & grid */}
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 mb-10">
              {SPECIALTIES.map((s) => (
                <button
                  key={s}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    s === 'All'
                      ? 'bg-slate-900 dark:bg-gold-500 text-white dark:text-slate-950'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-gold-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {advisors.slice(0, 8).map((advisor, i) => (
                <AdvisorCard key={`${advisor.id}-${i}`} advisor={advisor} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}