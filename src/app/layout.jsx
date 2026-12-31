import './globals.css';
import { SiteConfigProvider } from '@/components/SiteConfigProvider';

export const metadata = {
  title: 'iHomestay Canada — Homestay, Co-Living & Leasing in Toronto, Montreal & Vancouver',
  description:
    'Authentic and cultural accommodation experiences for international students in Canada. Homestay, Co-Living, Leasing Program, Agencies & Schools, and Host Families.',
  icons: {
    icon: '/images/brand/ihomestay-logo-icon.svg',
  },
};

const LOCAL_BUSINESS_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'iHomestay Canada',
  url: 'https://ihomestay.ca',
  telephone: '+1-416-579-9541',
  email: 'info@ihomestay.ca',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '421 Eglinton Ave W Suite #8',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    postalCode: 'M5N 1A4',
    addressCountry: 'CA',
  },
  areaServed: ['Toronto', 'Montreal', 'Vancouver'],
  sameAs: [
    'https://www.instagram.com/ihomestay.ca/',
    'https://www.facebook.com/ihomestaycanada/',
    'https://www.tiktok.com/@ihomestayca',
    'https://www.linkedin.com/company/ihomestay',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_LD) }}
        />
      </head>
      <body>
        <SiteConfigProvider>{children}</SiteConfigProvider>
      </body>
    </html>
  );
}
