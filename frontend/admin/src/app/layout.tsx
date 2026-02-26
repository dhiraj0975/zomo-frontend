// Libraries
import type { Metadata, Viewport } from 'next';
import { Roboto } from 'next/font/google';

// Globals Styled
import '@/styles/globals.css';
import '@/styles/common.scss';
import '@/styles/modules/login.scss';
import '@/styles/modules/sidebar.scss';

// Common Components
import ReduxProvider from '@/redux/Provider';
import AuthProvider from '@/contexts/Provider';
import ThemeProvider from '@/app/themeProvider';
import SnackbarProvider from '@/app/snackbarProvider';

const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-roboto',
  fallback: ['sans-serif'],
  subsets: ['latin'],
  display: 'swap',
});

const metaTitle = 'Zomo Admin';
const metaDescription =
  'Experience Zomo Health’s physician-integrated employee wellness programs for measurable health and productivity gains at your workplace.';
const metaImage = `${process.env.NEXT_PUBLIC_FRONT_END_URL}/images/auth/open_graph_banner.png`;

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: process.env.NEXT_PUBLIC_FRONT_END_URL,
    type: 'website',
    images: [
      {
        url: metaImage,
        width: 1200,
        height: 630,
        alt: metaTitle,
      },
    ],
  },
  twitter: {
    title: metaTitle,
    description: metaDescription,
    card: 'summary_large_image',
    images: [metaImage],
  },
  robots: 'noindex, nofollow',
};

export const viewport: Viewport = {
  themeColor: '#F1F7F8',
  width: 'device-width',
  height: 'device-height',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={roboto.className}>
      <body suppressHydrationWarning>
        <AuthProvider>
          <ReduxProvider>
            <ThemeProvider>
              <SnackbarProvider>{children}</SnackbarProvider>
            </ThemeProvider>
          </ReduxProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
