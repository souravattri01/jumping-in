import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Booking Enquiry | Jumping.in',
  description: 'Send a booking enquiry to the Jumping.in team.',
  robots: { index: false, follow: true },
};

export default function BookLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
