'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2, Menu, X, ChevronDown, Bell, User,
  LogIn, LayoutDashboard, Heart, BookOpen, TrendingUp, LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Properties', href: '/properties' },
  {
    label: 'Categories', href: '#',
    children: [
      { label: 'Residential', href: '/properties?type=RESIDENTIAL', icon: '🏠' },
      { label: 'Commercial', href: '/properties?type=COMMERCIAL', icon: '🏢' },
      { label: 'Land', href: '/properties?type=LAND', icon: '🌿' },
      { label: 'Industrial', href: '/properties?type=INDUSTRIAL', icon: '🏭' },
    ],
  },
  { label: 'Advisors', href: '/advisors' },
  { label: 'Insights', href: '/insights' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  // Simulate auth state — replace with real auth later
  const [isLoggedIn] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navBg = isHome
    ? scrolled
      ? 'bg-slate-950/95 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/20'
      : 'bg-transparent'
    : 'bg-slate-950/95 backdrop-blur-md border-b border-white/5';

  return (
    <>
      <header className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', navBg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gold-500 rounded-lg rotate-12 group-hover:rotate-45 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-slate-950 relative z-10 -rotate-12 group-hover:-rotate-45 transition-transform duration-500" />
                </div>
              </div>
              <span className="font-display text-3xl font-bold text-white tracking-tight">
                Ottera City
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative">
                    <button
                      onMouseEnter={() => setActiveDropdown(link.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                    >
                      {link.label}
                      <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', activeDropdown === link.label && 'rotate-180')} />
                    </button>
                    <div
                      onMouseEnter={() => setActiveDropdown(link.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      className={cn(
                        'absolute top-full left-0 mt-1 w-52 glass-dark rounded-xl overflow-hidden transition-all duration-200',
                        activeDropdown === link.label ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none',
                      )}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <span className="text-base">{child.icon}</span>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-lg transition-all',
                      pathname === link.href
                        ? 'text-gold-400 bg-gold-500/10'
                        : 'text-white/70 hover:text-white hover:bg-white/5',
                    )}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-3">
              {isLoggedIn ? (
                <>
                  <button className="relative p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-500 rounded-full" />
                  </button>
                  <Link href="/dashboard/user" className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all">
                    <div className="w-7 h-7 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-gold-400" />
                    </div>
                    <span className="text-sm text-white/80">Dashboard</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="px-5 py-2.5 text-sm font-semibold bg-gold-500 hover:bg-gold-600 text-slate-950 rounded-lg transition-colors shadow-lg shadow-gold-500/20"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={cn(
        'fixed inset-0 z-40 lg:hidden transition-all duration-300',
        mobileOpen ? 'visible' : 'invisible',
      )}>
        <div
          className={cn('absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity', mobileOpen ? 'opacity-100' : 'opacity-0')}
          onClick={() => setMobileOpen(false)}
        />
        <div className={cn(
          'absolute top-0 right-0 bottom-0 w-72 bg-slate-950 border-l border-white/5 transition-transform duration-300 overflow-y-auto',
          mobileOpen ? 'translate-x-0' : 'translate-x-full',
        )}>
          <div className="p-6 pt-20">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <p className="px-3 pt-3 pb-1 text-xs font-semibold text-white/30 uppercase tracking-widest">{link.label}</p>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <span>{child.icon}</span>{child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-6 pt-6 border-t border-white/5 flex flex-col gap-3">
              <Link href="/login" onClick={() => setMobileOpen(false)} className="px-4 py-2.5 text-sm font-medium text-center text-white/70 border border-white/10 rounded-lg hover:bg-white/5">
                Sign In
              </Link>
              <Link href="/register" onClick={() => setMobileOpen(false)} className="px-4 py-2.5 text-sm font-semibold text-center bg-gold-500 text-slate-950 rounded-lg">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
