import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import {
  Navbar,
  Footer,
  WhatsAppFloatingButton,
  LiveTicker,
  JsonLd,
  SITE_CONFIGS
} from '@ramji/shared';

const config = SITE_CONFIGS.ramji4;

export const metadata: Metadata = {
  metadataBase: new URL('https://ramji247ipl.com'),
  title: {
    default: "RAMJI247 | IPL Tournament Guides & Cricket Exchange Arena",
    template: "%s | RAMJI247",
  },
  description: config.description,
  keywords: [
    "RAMJI247 IPL",
    "IPL Cricket ID Online",
    "IPL Match Winner Odds",
    "IPL Schedule & Teams",
    "IPL Toss Prediction ID",
    "IPL Session Rates",
    "Indian Premier League Exchange",
    "Official IPL ID WhatsApp"
  ],
  authors: [{ name: config.name }],
  creator: config.name,
  publisher: config.name,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: config.domain,
  },
  verification: {
    google: '5fDi0Wznjr1mJRtL5ADh0Cw4G_5ZKtsjPWcN6JOsAWk',
  },
  openGraph: {
    title: `${config.name} | Live Sports Trading & Exchange ID`,
    description: config.description,
    url: config.domain,
    siteName: config.name,
    images: [
      {
        url: '/images/logo.png',
        width: 1000,
        height: 216,
        alt: `${config.name} Brand Logo`,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${config.name} | Instant Exchange ID on WhatsApp`,
    description: config.description,
    images: ['/images/logo.png'],
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${config.domain}/#website`,
        'url': config.domain,
        'name': config.name,
        'description': config.description,
      },
      {
        '@type': 'Organization',
        '@id': `${config.domain}/#organization`,
        'name': config.name,
        'url': config.domain,
        'logo': `${config.domain}/images/logo.png`,
        'sameAs': [
          'https://www.ramji247sport.com/',
          'https://www.ramji247id.com/',
          'https://www.ramji247cricket.live/',
          'https://ramji247online.com/',
          'https://wa.me/918360750829'
        ],
        'contactPoint': {
          '@type': 'ContactPoint',
          'telephone': `+91-${config.whatsappNumber}`,
          'email': 'support@ramji247ipl.com',
          'contactType': 'customer service',
        }
      }
    ]
  };

  return (
    <html lang="en" className="dark">
      <head>
        <JsonLd data={jsonLdData} />
      </head>
      <body className="bg-[#040914] text-neutral-100 flex flex-col min-h-screen antialiased selection:bg-sky-500 selection:text-black">
                {/* Google Tag Manager (non-blocking) */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TDCVDVXL');`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TDCVDVXL"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <LiveTicker badgeText="RAMJI247 IPL TRADING" />
        <Navbar
          siteName={config.name}
          brandNumber={config.brandNumber}
          accentColor="text-sky-400 border-sky-500/30"
          badgeStyle="bg-sky-500/10 text-sky-400"
        />
        <main className="flex-1 w-full">
          {children}
        </main>
        <Footer
          siteName={config.name}
          brandNumber={config.brandNumber}
          tagline={config.tagline}
        />
        <WhatsAppFloatingButton
          siteName={config.name}
          customMessage={config.defaultWhatsAppMessage}
        />
      </body>
    </html>
  );
}

