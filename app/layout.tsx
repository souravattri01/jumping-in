import type { Metadata } from 'next';
import './globals.css';
import JsonLd from './components/JsonLd';

const siteUrl = 'https://www.jumping.co.in';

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
      <body>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': 'https://www.jumping.co.in/#organization',
          name: 'Jumping.in',
          url: siteUrl,
          logo: 'https://www.jumping.co.in/images/jumping-logo.webp',
          email: 'indiajumping.in@gmail.com',
          telephone: '+917889587969',
          description: 'Adventure activity booking and enquiry platform for bungee jumping and river rafting experiences in Shivpuri, Rishikesh, Uttarakhand, India.',
          areaServed: { '@type': 'Place', name: 'Rishikesh, Uttarakhand, India' },
        }} />
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': 'https://www.jumping.co.in/#website',
          name: 'Jumping.in',
          url: siteUrl,
          publisher: { '@id': 'https://www.jumping.co.in/#organization' },
          inLanguage: 'en-IN',
        }} />
        {children}
      </body>
    </html>
  );
}
