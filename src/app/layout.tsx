import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Noto_Sans_Devanagari, Noto_Sans_Gujarati, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import './effects.css';
import StructuredData from '@/components/StructuredData';
import Cursor from '@/components/fx/Cursor';
import { company, site } from '@/data/site';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  display: 'swap',
});

const devanagari = Noto_Sans_Devanagari({
  variable: '--font-devanagari',
  subsets: ['devanagari'],
  weight: ['800'],
  display: 'swap',
});

const gujarati = Noto_Sans_Gujarati({
  variable: '--font-gujarati',
  subsets: ['gujarati'],
  weight: ['800'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono-jb',
  subsets: ['latin'],
  display: 'swap',
});

/* Google Search Console verification token; empty until Sumit adds the property. */
const GOOGLE_SITE_VERIFICATION = '';

/* Under 60 characters so search results show it whole. */
const title = `${site.name} | Full-Stack Engineer & Founder, ${company.name.split(' ')[0]}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  keywords: [
    'Sumit Chavda',
    'Sumit Chavda software engineer',
    'LeelaRam Technologies founder',
    'Upfront AI resume app',
    'SellRank Shopify app',
    'Full-Stack Engineer Mumbai',
    'React Native developer',
    'Next.js developer',
    'Node.js developer',
    'Shopify app developer',
    'Headless commerce developer',
    'LLM integration',
    'Software Engineer Mumbai',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: site.url,
    siteName: site.name,
    title,
    description: site.metaDescription,
    locale: 'en_IN',
    firstName: 'Sumit',
    lastName: 'Chavda',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Search Console ownership tag (HTML-tag method). Paste only the content value.
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  themeColor: '#F7F6F0',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables live on <html> so the --font-sans / --font-mono theme
    // tokens (declared at :root) can resolve them.
    <html
      lang="en"
      className={`${jakarta.variable} ${outfit.variable} ${devanagari.variable} ${gujarati.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Without JS the IntersectionObserver never fires, so keep every
            revealed block visible rather than blank. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <StructuredData />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
