import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import './globals.css';
import WebMcpTools from '../components/WebMcpTools';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

const SITE_URL = 'https://clearbypolitical.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Political Digital Marketing & Campaign Services in India | Clearby Political',
    template: '%s | Clearby Political',
  },
  description:
    'Clearby Political provides political digital marketing, social media management, candidate branding, campaign websites, advertising, video and printing for leaders, candidates and parties in India.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Political Digital Marketing & Campaign Services in India | Clearby Political',
    description:
      'Strategy, election advertising, creative communication, campaign technology and printing for candidates, parties and campaign teams across India.',
    url: SITE_URL,
    siteName: 'Clearby Political',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Political Digital Marketing & Campaign Services in India | Clearby Political',
    description:
      'Strategy, election advertising, creative communication, campaign technology and printing for candidates, parties and campaign teams across India.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Clearby Political',
      url: SITE_URL,
      email: 'contact@clearbyservices.com',
      telephone: '+91-7020112146',
      description:
        'Clearby Political provides political digital marketing, social media management, candidate branding, campaign websites, advertising, video and printing for leaders, candidates and parties in India.',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'VJ Indilife, Sus-Pashan Road, Vardayani Society, Sutarwadi, Pashan',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411021',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: '+91-7020112146',
        email: 'contact@clearbyservices.com',
        url: `${SITE_URL}/contact/`,
        availableLanguage: ['English', 'Hindi', 'Marathi'],
      },
      sameAs: [
        'https://clearbyservices.com',
        'https://www.linkedin.com/company/clearbypolitical',
        'https://x.com/clearbypolitical',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Clearby Political',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#political-digital-marketing`,
      name: 'Political Digital Marketing & Campaign Services',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      serviceType: [
        'Political Digital Marketing',
        'Social Media Management',
        'Candidate Branding',
        'Campaign Websites',
        'Political Advertising',
        'Campaign Video',
        'Campaign Printing',
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <WebMcpTools />
        {children}
      </body>
    </html>
  );
}