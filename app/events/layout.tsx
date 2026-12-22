import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tsengphoto.ca'),
  title: 'Event Photography Services | Tseng Photography',
  description:
    'Professional event photography in Vancouver and Kelowna. See past dance shows, club nights, and galas, or book your event.',
  keywords: [
    'event photography',
    'corporate events',
    'Vancouver events',
    'Kelowna events',
    'wedding photography',
    'celebration photography',
    'professional event photographer',
    'event coverage',
  ],
  openGraph: {
    title: 'Event Photography Services | Tseng Photography',
    description:
      'Professional event photography in Vancouver and Kelowna. See past dance shows, club nights, and galas.',
    url: 'https://www.tsengphoto.ca/events',
    siteName: 'Tseng Photography',
    type: 'website',
    locale: 'en_CA',
    images: [
      {
        url: '/landing/carousel/carousel_1.webp',
        width: 1200,
        height: 630,
        alt: 'Tseng Photography Events',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Event Photography Services | Tseng Photography',
    description:
      'Professional event photography in Vancouver and Kelowna. See past dance shows, club nights, and galas.',
    images: ['/landing/carousel/carousel_1.webp'],
  },
  alternates: {
    canonical: '/events',
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
