import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tsengphoto.ca'),
  title: 'Photography Series & Projects | Tseng Photography',
  description:
    'Street, portrait, cityscape, and landscape series by Vancouver and Kelowna photographer Matthew Tseng.',
  keywords: [
    'photography series',
    'photo projects',
    'artistic photography',
    'Vancouver photographer',
    'Kelowna photographer',
    'photography portfolio',
    'creative photography',
    'photo exhibition',
  ],
  openGraph: {
    title: 'Photography Series & Projects | Tseng Photography',
    description:
      'Street, portrait, cityscape, and landscape series by Vancouver and Kelowna photographer Matthew Tseng.',
    url: 'https://www.tsengphoto.ca/series',
    siteName: 'Tseng Photography',
    type: 'website',
    locale: 'en_CA',
    images: [
      {
        url: '/landing/carousel/carousel_2.webp',
        width: 1200,
        height: 630,
        alt: 'Tseng Photography Series',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photography Series & Projects | Tseng Photography',
    description:
      'Street, portrait, cityscape, and landscape series by Vancouver and Kelowna photographer Matthew Tseng.',
    images: ['/landing/carousel/carousel_2.webp'],
  },
  alternates: {
    canonical: '/series',
  },
};

export default function SeriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
