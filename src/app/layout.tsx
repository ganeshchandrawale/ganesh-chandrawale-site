import type { Metadata } from 'next'
import '../styles/globals.css'

const BASE_URL = 'https://ganeshchandrawale.info'

export const metadata: Metadata = {
  title: {
    default: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
    template: '%s | Ganesh Chandrawale',
  },
  description:
    'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
  keywords: [
    'Ganesh Chandrawale',
    'Problem Solving',
    'Solution Architecture',
    'Business and Technology',
    'Digital Transformation',
    'AI and Future of Work',
    'API Governance',
    'Technology Leadership',
  ],
  authors: [{ name: 'Ganesh Chandrawale', url: BASE_URL }],
  creator: 'Ganesh Chandrawale',
  publisher: 'Ganesh Chandrawale',
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: BASE_URL,
    siteName: 'Ganesh Chandrawale',
    title: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
    description:
      'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ganesh Chandrawale | Problem Solving, Technology & Ideas',
    description:
      'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'iBrGG6Rvif1F7kyect61UjIChfWCKC2KnLpBx5w3s2A',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ganesh Chandrawale',
  url: BASE_URL,
  jobTitle: 'Lead Solution & Data Architect',
  description:
    'Exploring complex problems across business, technology and people. Practical work, lessons and perspectives from Ganesh Chandrawale.',
  knowsAbout: [
    'Problem Solving',
    'Solution Architecture',
    'Digital Transformation',
    'Business Analysis',
    'AWS Cloud',
    'API Governance',
    'AI and Future of Work',
  ],
  sameAs: [
    'https://www.linkedin.com/in/ganesh-chandrawale-7b734433/',
    'https://github.com/ganeshchandrawale',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Witney',
    addressCountry: 'GB',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="grain">
        {children}
      </body>
    </html>
  )
}
