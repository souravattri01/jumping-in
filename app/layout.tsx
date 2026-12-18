import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://jumping.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bungee Jumping in Rishikesh | Jumping.in',
    template: '%s | Jumping.in',
  },
  description:
    'Explore bungee jumping in Rishikesh, Shivpuri. Compare jump experiences, check prices starting at ₹1,999, and enquire about your adventure with Jumping.in.',
  keywords: [
    'bungee jumping in Rishikesh',
    'best bungee jumping in Rishikesh',
    'bungee jumping price in Rishikesh',
    'bungee jumping Shivpuri',
    'highest bungee jumping in India',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Jumping.in',
    title: 'Bungee Jumping in Rishikesh | Jumping.in',
    description:
      'Compare bungee jumping experiences in Shivpuri, Rishikesh. Find your jump and plan your next adventure.',
    images: ['/images/bungee-230m.webp'],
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
