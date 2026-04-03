import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, DM_Mono } from 'next/font/google';
import '@/styles/globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Ottera City — Premium Real Estate Investment Platform',
    template: '%s | Ottera City',
  },
  description: 'Discover, analyse and invest in premium real estate across India. Land, residential, commercial and industrial properties with AI-powered investment insights.',
  keywords: ['real estate', 'property investment', 'India', 'land', 'commercial property', 'ROI'],
  authors: [{ name: 'Ottera City' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://otteracity.in',
    siteName: 'Ottera City',
    title: 'Ottera City — Premium Real Estate Investment Platform',
    description: 'Discover and invest in premium real estate across India.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#0d1220',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
