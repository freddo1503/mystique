import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono, Bebas_Neue, VT323 } from 'next/font/google';
import { NoiseOverlay } from '@/components/noise-overlay';
import { Nav } from '@/components/nav';
import { ThemeProvider, ThemeScript } from '@/components/theme-provider';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mystique',
  description: 'AI-native dashboard generator',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#111111" />
        <ThemeScript />
      </head>
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${bebasNeue.variable} ${vt323.variable} grid-bg`}
      >
        <ThemeProvider>
          <NoiseOverlay />
          <div className="scanlines" aria-hidden="true" />
          <div className="crt-refresh-band" aria-hidden="true" />
          <div className="vignette" aria-hidden="true" />
          <Nav />
          <main style={{ maxWidth: 'var(--m-content-max)', margin: '0 auto', padding: '0 var(--m-space-8)' }}>
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
