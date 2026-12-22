import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tsengphoto.ca'),
  title: 'Video Collections | Tseng Photography',
  description:
    'Videos filmed and edited by Matthew Tseng, a photographer and videographer in Vancouver and Kelowna.',
  keywords: [
    'video collections',
    'videography',
    'video production',
    'video editing',
    'Vancouver videographer',
    'Kelowna videographer',
    'professional videography',
    'video portfolio',
    'event videography',
  ],
  openGraph: {
    title: 'Video Collections | Tseng Photography',
    description:
      'Videos filmed and edited by Matthew Tseng, a photographer and videographer in Vancouver and Kelowna.',
    url: 'https://www.tsengphoto.ca/video-collections',
    siteName: 'Tseng Photography',
    type: 'website',
    locale: 'en_CA',
    images: [
      {
        url: '/landing/carousel/carousel_1.webp',
        width: 1200,
        height: 630,
        alt: 'Tseng Photography Video Collections',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Collections | Tseng Photography',
    description:
      'Videos filmed and edited by Matthew Tseng, a photographer and videographer in Vancouver and Kelowna.',
    images: ['/landing/carousel/carousel_1.webp'],
  },
  alternates: {
    canonical: '/video-collections',
  },
};

export default function VideoCollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
