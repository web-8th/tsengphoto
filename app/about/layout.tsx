import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tsengphoto.ca'),
  title: 'About | Tseng Photography',
  description:
    'Matthew Tseng is an event and portrait photographer in Vancouver and Kelowna, shooting since 2016.',
  keywords: [
    'about Tseng Photography',
    'photography team',
    'photography mission',
    'event photos',
    'Vancouver photographer',
    'Kelowna photographer',
    'wedding photography',
    'professional photography',
    'photo portfolio',
  ],
  openGraph: {
    title: 'About | Tseng Photography',
    description:
      'Matthew Tseng is an event and portrait photographer in Vancouver and Kelowna, shooting since 2016.',
    url: 'https://www.tsengphoto.ca/about',
    siteName: 'Tseng Photography',
    type: 'website',
    locale: 'en_CA',
    images: [
      {
        url: '/landing/carousel/carousel_5.webp',
        width: 1200,
        height: 630,
        alt: 'Tseng Photography About',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Tseng Photography',
    description:
      'Matthew Tseng is an event and portrait photographer in Vancouver and Kelowna, shooting since 2016.',
    images: ['/landing/carousel/carousel_5.webp'],
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
