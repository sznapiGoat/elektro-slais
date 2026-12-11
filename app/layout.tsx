import type { Metadata, Viewport } from 'next';
import { Gabarito, Public_Sans, IBM_Plex_Mono } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const display = Gabarito({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Public_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Elektrikář a revize Dešenice | Elektroinstalace Pavel Šlais',
    template: '%s | Elektroinstalace Pavel Šlais',
  },
  description:
    'Elektrikář a revizní technik v Dešenicích a okolí. Kompletní elektroinstalace bytů, domů a průmyslových prostor, opravy, elektroměrové rozvaděče a revize vyhrazených elektrických zařízení v rozsahu E1A bez omezení napětí.',
  keywords: [
    'elektrikář Dešenice',
    'elektroinstalace',
    'elektrikář',
    'revize elektro',
    'revizní technik E1A',
    'elektroměrový rozvaděč',
    'revize spotřebičů',
  ],
  openGraph: {
    title: 'Elektroinstalace Pavel Šlais',
    description:
      'Elektroinstalace, opravy, elektroměrové rozvaděče a revize v rozsahu E1A bez omezení napětí.',
    url: site.url,
    siteName: site.name,
    locale: 'cs_CZ',
    type: 'website',
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#10141A',
  viewportFit: 'cover',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  name: site.name,
  telephone: '+420 605 165 434',
  email: site.email,
  url: site.url,
  areaServed: 'Dešenice a okolí',
  description:
    'Elektroinstalace bytů, domů a průmyslových prostor, opravy do 1000 V, elektroměrové rozvaděče a revize vyhrazených elektrických zařízení v rozsahu E1A.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="cs"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Přeskočit na obsah
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
