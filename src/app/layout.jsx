import { Oswald, Plus_Jakarta_Sans } from 'next/font/google';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StickyActions from '../components/StickyActions';
import { BUSINESS_CONFIG } from '../data/transportData';

// Global Stylesheets
import '../styles/main.css';
import '../styles/navbar.css';
import '../styles/hero.css';
import '../styles/calculator.css';
import '../styles/fleet.css';
import '../styles/tracking.css';
import '../styles/pages.css';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://transport-service-india.vercel.app'),
  title: {
    default: 'Transport Near Mumbai | Vanguard Roadways & Tempo Logistics (+91 98765 43210)',
    template: '%s | Vanguard Roadways & Logistics',
  },
  description:
    'Looking for transport near Mumbai? Vanguard Roadways offers 24/7 Tata Ace, Bolero Pickup & 14ft-32ft truck hire in Mumbai, Navi Mumbai, Thane & Bhiwandi. Call +91 98765 43210 for instant fares & live GPS.',
  keywords: [
    'transport near Mumbai',
    'transport service near Mumbai',
    'tempo service near me Mumbai',
    'tempo service in Mumbai',
    'Tata Ace on rent Mumbai',
    'truck transport Mumbai',
    'packers and movers Mumbai',
    'mini truck hire Navi Mumbai',
    'tempo hire Thane',
    'Bhiwandi warehouse transport',
    'JNPT container transport',
    'Mumbai to Pune truck transport',
    'tempo service Andheri',
    'goods transport India',
    'All India FTL freight',
    'house shifting Mumbai',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  authors: [{ name: 'Vanguard Roadways & Transport Co.' }],
  creator: 'Vanguard Roadways & Transport Co.',
  publisher: 'Vanguard Roadways & Transport Co.',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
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
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://transport-service-india.vercel.app/',
    siteName: 'Vanguard Roadways & Tempo Logistics Mumbai',
    title: 'Vanguard Logistics | Direct Tempo & Truck Transport in Mumbai & Pan-India',
    description:
      'Direct fleet tempo & truck transport across Mumbai (Andheri, BKC, Vashi, Thane, Bhiwandi) & Pan-India. Tata Ace, Bolero & 32ft FTL with instant fares & live GPS.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vanguard Roadways Commercial Fleet - Transport Near Mumbai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transport Near Mumbai | Vanguard Logistics (+91 98765 43210)',
    description:
      'Direct fleet tempo & truck transport across Mumbai, Navi Mumbai, Thane, Pune & Pan-India routes. Call +91 98765 43210.',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'V8f0J8ZCCksA3QqysLVFYCU6PckCFFdtCt34JiR86vs',
  },
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Mumbai, Navi Mumbai, Thane, Maharashtra, India',
    'geo.position': '19.0760;72.8777',
    ICBM: '19.0760, 72.8777',
    target_country: 'in',
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'MovingCompany'],
    '@id': 'https://transport-service-india.vercel.app/#organization',
    name: BUSINESS_CONFIG.brandName,
    alternateName: 'Vanguard Goods Transport Mumbai',
    description:
      'Direct fleet goods transport, tempo hire, Tata Ace, Bolero Pickup, and 14ft-32ft container trucks near Mumbai, Navi Mumbai, Thane, Bhiwandi, and Pan-India.',
    url: 'https://transport-service-india.vercel.app',
    logo: 'https://transport-service-india.vercel.app/icon-512.png',
    image: 'https://transport-service-india.vercel.app/og-image.png',
    telephone: BUSINESS_CONFIG.phonePrimary,
    email: BUSINESS_CONFIG.emailBooking,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, NEFT, RTGS, Credit Card, Corporate Invoicing',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gala 14, APMC Truck Terminal, Sector 19, Vashi',
      addressLocality: 'Navi Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400705',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.076,
      longitude: 72.8777,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_CONFIG.phonePrimary,
        contactType: 'customer service',
        areaServed: ['IN', 'Mumbai', 'Navi Mumbai', 'Thane', 'Pune'],
        availableLanguage: ['English', 'Hindi', 'Marathi'],
        contactOption: 'TollFree',
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_CONFIG.phoneSecondary,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Marathi'],
      },
    ],
    department: [
      {
        '@type': 'LocalBusiness',
        name: 'Vanguard Andheri East / Western Suburbs Desk',
        telephone: '+91 98765 43211',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit 8, MIDC Central Road, Andheri East',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400093',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'LocalBusiness',
        name: 'Vanguard Thane & Bhiwandi Logistics Hub',
        telephone: '+91 98765 43212',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Building B-4, Mankoli Logistics Park, Bhiwandi',
          addressLocality: 'Thane',
          addressRegion: 'Maharashtra',
          postalCode: '421302',
          addressCountry: 'IN',
        },
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mumbai & All-India Transport Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tata Ace & Mini Tempo Hire Near Mumbai',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '14ft to 32ft Container Truck & Intercity FTL',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mumbai House Shifting & Office Relocation',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Bhiwandi Warehouse & JNPT Port Freight',
          },
        },
      ],
    },
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Navi Mumbai' },
      { '@type': 'City', name: 'Thane' },
      { '@type': 'City', name: 'Bhiwandi' },
      { '@type': 'City', name: 'Pune' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1280',
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <html lang="en" className={`${oswald.variable} ${plusJakartaSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <div className="app-layout">
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <StickyActions />
        </div>
      </body>
    </html>
  );
}
