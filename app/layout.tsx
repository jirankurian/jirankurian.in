import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import SkipLink from '@/components/SkipLink';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { founderConfig, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${founderConfig.displayName} — Founder & Systems Architect`,
    template: `%s · ${founderConfig.fullName}`,
  },
  description:
    'Founder and systems architect behind the Innvt ecosystem — building local-first software, pure-Rust intelligence substrates (Ava Core, Ava, Omega OS), Spatial Glassmorphism foundations, and post-quantum secure applications.',
  authors: [{ name: founderConfig.fullName }],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: `${founderConfig.displayName} — Founder & Systems Architect`,
    description:
      'Architecting local-first software, pure-Rust intelligence substrates, and sovereign applications across the Innvt ecosystem.',
    url: SITE_URL,
    siteName: founderConfig.fullName,
    type: 'profile',
    locale: 'en_US',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07080d' },
    { media: '(prefers-color-scheme: light)', color: '#f4f6fa' },
  ],
};

const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get('theme');if(p==='light'||p==='dark'){document.documentElement.dataset.theme=p;return;}var s=window.localStorage.getItem('jk-theme');if(s==='light'||s==='dark'){document.documentElement.dataset.theme=s;return;}var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.dataset.theme=m?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <SkipLink />
        <div aria-hidden="true" className="ambient-backdrop" />
        <ThemeProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
