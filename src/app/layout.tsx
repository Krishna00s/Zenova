import type { Metadata } from 'next';
import { Instrument_Serif, Manrope } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { BRAND_CONFIG } from '@/config/brand';
import { CONTACT_CONFIG } from '@/config/contact';
import { SITE_CONFIG } from '@/config/site';

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
  preload: true,
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: BRAND_CONFIG.meta.title,
    template: BRAND_CONFIG.meta.titleTemplate,
  },
  description: BRAND_CONFIG.meta.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: BRAND_CONFIG.meta.title,
    description: BRAND_CONFIG.meta.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 900,
        alt: 'Zenova Enterprises — Web, Content, Creative & Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND_CONFIG.meta.title,
    description: BRAND_CONFIG.meta.description,
    images: [SITE_CONFIG.ogImage],
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
      url: SITE_CONFIG.url,
      email: CONTACT_CONFIG.email.primary,
      telephone: CONTACT_CONFIG.phone.international,
      sameAs: [
        CONTACT_CONFIG.social.instagram.url,
        CONTACT_CONFIG.social.linkedin.url,
      ],
    },
    {
      '@type': 'WebSite',
      name: BRAND_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${manrope.variable}`}
    >
      <body className="bg-ivory text-ink font-sans antialiased min-h-screen flex flex-col selection:bg-forest selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-full focus:bg-forest focus:text-ivory focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <div id="main-content" className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
