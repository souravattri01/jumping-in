import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://jumping.co.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bungee Jumping in Rishikesh | Prices & Experiences',
    template: '%s | Jumping.in',
  },
  description:
    'Explore the best bungee jumping in Rishikesh at Shivpuri. Compare 55m and listed 230m jumps, check prices from ₹2,200, and enquire with Jumping.in.',
  keywords: [
    'bungee jumping in Rishikesh',
    'best bungee jumping in Rishikesh',
    'bungee jumping price in Rishikesh',
    'bungee jumping Shivpuri',
    'highest bungee jumping in India',
  ],
  alternates: { canonical: '/' },
  icons: { icon: '/images/jumping-logo.webp', apple: '/images/jumping-logo.webp' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Jumping.in',
    title: 'Bungee Jumping in Rishikesh | Prices & Experiences | Jumping.in',
    description:
      'Compare bungee jumping experiences in Shivpuri, Rishikesh. Find your jump and plan your next adventure.',
    images: ['/images/jumping-home-hero.webp'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
