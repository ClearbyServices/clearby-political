import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import WebMcpTools from '../components/WebMcpTools';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

const SITE_URL = 'https://www.clearbypolitical.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: '/icon.png',
  },
  title: {
    default: 'Political Advertising & Election Campaign Strategy Agency in India',
    template: '%s | Clearby Political',
  },
  description:
    'Looking for political campaign support? Get ground surveys, campaign planning, Google & Meta ads, social media, field coordination, and political branding.',
  verification: {
    google: 'ILqQfLwopvAG0AgUAWFEpzeBw3YH9OkX4881hQHEFuQ',
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Political Advertising & Election Campaign Strategy Agency in India',
    description:
      'Looking for political campaign support? Get ground surveys, campaign planning, Google & Meta ads, social media, field coordination, and political branding.',
    url: `${SITE_URL}/`,
    siteName: 'Clearby Political',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Political Advertising & Election Campaign Strategy Agency in India',
    description:
      'Looking for political campaign support? Get ground surveys, campaign planning, Google & Meta ads, social media, field coordination, and political branding.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Clearby Political',
      url: `${SITE_URL}/`,
      email: 'contact@clearbypolitical.com',
      telephone: '+91-7020112146',
      description:
        'Looking for political campaign support? Get ground surveys, campaign planning, Google & Meta ads, social media, field coordination, and political branding.',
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
        email: 'contact@clearbypolitical.com',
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
      url: `${SITE_URL}/`,
      name: 'Clearby Political',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#political-digital-marketing`,
      name: 'Political Advertising & Election Campaign Strategy',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      serviceType: [
        'Political Advertising',
        'Election Campaign Strategy',
        'Ground Surveys',
        'Google & Meta Political Ads',
        'Social Media Management',
        'Field Coordination',
        'Political Branding',
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W766BPFK');`}
        </Script>
      </head>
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