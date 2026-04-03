import Link from 'next/link';
import { Building2, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
  ],
  Properties: [
    { label: 'Residential', href: '/properties?type=RESIDENTIAL' },
    { label: 'Commercial', href: '/properties?type=COMMERCIAL' },
    { label: 'Land', href: '/properties?type=LAND' },
    { label: 'Industrial', href: '/properties?type=INDUSTRIAL' },
  ],
  Investors: [
    { label: 'Investment Insights', href: '/insights' },
    { label: 'ROI Calculator', href: '/insights#calculator' },
    { label: 'Market Reports', href: '/insights#reports' },
    { label: 'Talk to Advisor', href: '/advisors' },
  ],
  Support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

const SOCIAL_LINKS = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const CITIES = ['Mumbai', 'Bangalore', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Ahmedabad', 'Kolkata'];

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      {/* Cities strip */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span className="text-xs font-medium text-white/30 uppercase tracking-widest shrink-0">Markets</span>
            {CITIES.map((city) => (
              <Link
                key={city}
                href={`/properties?city=${city}`}
                className="text-xs text-white/40 hover:text-gold-400 transition-colors"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gold-500 rounded-lg rotate-12 group-hover:rotate-45 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-slate-950 relative z-10 -rotate-12 group-hover:-rotate-45 transition-transform duration-500" />
                </div>
              </div>
              <span className="font-display text-2xl font-bold text-white tracking-tight">Ottera City</span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
              India's premier real estate investment platform. Discover, analyse and invest in properties with confidence.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-gold-400 hover:border-gold-400/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">{section}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Ottera City Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/25">All systems operational</span>
          </div>
          <p className="text-xs text-white/25">RERA Compliant · ISO 9001:2015</p>
        </div>
      </div>
    </footer>
  );
}
