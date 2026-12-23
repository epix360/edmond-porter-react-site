import { Inter, Noto_Serif } from 'next/font/google'
import Script from 'next/script'
import CookieConsent from './components/CookieConsent';
import { getStructuredData } from './utils/structuredData';
import './globals.css'

// Font optimization with CSS variables for Tailwind integration
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-body'
})

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-headline'
})

// Material Symbols stylesheet URL — loaded async after hydration so it
// does not block first paint. Subset is restricted via icon_names to keep
// the CSS payload small.
const MATERIAL_SYMBOLS_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=arrow_back,arrow_forward,article,auto_awesome,book_2,calendar_today,check_circle,close,link,mail,menu,military_tech,open_in_new,rss_feed&display=swap';

// Next.js Metadata API for global SEO
export const metadata = {
  metadataBase: new URL('https://edmondaporter.com'),
  title: 'Edmond A Porter | Utah Author of Historical Fiction & Memoir',
  description: 'Award-winning Utah author Edmond A Porter writes historical fiction, memoir, and poetry — including Turbulent Waters, a romance set against the 1976 Teton Dam collapse.',
  keywords: [
    'Edmond A Porter',
    'Edmond Porter',
    'Utah author',
    'Idaho author',
    'historical fiction author',
    'historical fiction romance',
    'memoir',
    'rural memoir',
    'essays and poetry',
    'Turbulent Waters',
    'The Seasons That Made Me',
    'Teton Dam collapse',
    'Teton Dam flood',
    '1976 Idaho flood',
    'Rexburg Idaho',
    'Preston Idaho',
    'dairy farm memoir',
    'League of Utah Writers',
    "The Writers' Cache",
    'Redwood Vail Press',
  ],
  authors: [{ name: 'Edmond A Porter' }],
  openGraph: {
    title: 'Edmond A Porter | Utah Author of Historical Fiction & Memoir',
    description: 'Award-winning Utah author Edmond A Porter writes historical fiction, memoir, and poetry — including Turbulent Waters, a romance set against the 1976 Teton Dam collapse.',
    url: '/',
    siteName: 'Edmond A Porter',
    type: 'website',
    images: [
      {
        url: 'https://edmondaporter.com/images/Edmond_Headshot.webp',
        width: 1200,
        height: 630,
        alt: 'Edmond A Porter - Contemporary Author',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edmond A Porter | Utah Author of Historical Fiction & Memoir',
    description: 'Award-winning Utah author Edmond A Porter writes historical fiction, memoir, and poetry — including Turbulent Waters, a romance set against the 1976 Teton Dam collapse.',
    images: ['https://edmondaporter.com/images/Edmond_Headshot.webp'],
    creator: '@eporter609',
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
}

// Site-wide JSON-LD: WebSite (sitelinks search box eligibility) and Person
// (author/knowledge graph). Rendered once in <head> via app/layout.js.
const websiteSchema = getStructuredData('website');
const authorSchema = getStructuredData('author');

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSerif.variable}`}>
      <head>
        {/* Warm up the connection for the icon font we'll lazy-load below */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* No manual LCP image preload: the hero <img> in HomePageTop.js carries
            fetchPriority="high", so Next.js auto-generates a responsive preload
            (with imageSrcSet/imageSizes) matching the exact variant it renders.
            A manual href-only preload here just duplicated it with the wrong
            (full-size) variant, which the browser flagged as "preloaded but not
            used." */}

        {/* Site-wide JSON-LD: WebSite + Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
        />
      </head>
      <body className={`${inter.className} ${notoSerif.className} bg-background text-on-background font-body leading-relaxed selection:bg-secondary-container`} suppressHydrationWarning={true}>
        {children}
        <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />

        {/* Inject the Material Symbols stylesheet after hydration so it
            doesn't block first paint. Using a tiny inline injector instead
            of <link rel="stylesheet"> keeps icon CSS off the critical path. */}
        <Script id="material-symbols-loader" strategy="afterInteractive">
          {`(function(){var l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(MATERIAL_SYMBOLS_HREF)};document.head.appendChild(l);})();`}
        </Script>
        <noscript>
          <link rel="stylesheet" href={MATERIAL_SYMBOLS_HREF} />
        </noscript>
      </body>
    </html>
  )
}
