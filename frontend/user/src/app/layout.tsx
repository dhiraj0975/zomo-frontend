import type { Metadata } from 'next';
import { Epilogue } from 'next/font/google';
import '@/styles/globals.css';

import '@/styles/common.scss';
import ReduxProvider from '@/redux/Provider';
import AuthProvider from '@/contexts/Provider';
import ThemeProvider from '@/app/themeProvider';
import SnackbarProvider from '@/app/snackbarProvider';
import './globals.css';
import FirebaseListener from '@/components/FirebaseListener';

const roboto = Epilogue({
  weight: ['300', '400', '500', '700', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
});

const metaTitle = 'Zomo Health';
const metaDescription =
  'Experience Zomo Health’s physician-integrated employee wellness programs for measurable health and productivity gains at your workplace.';
const metaImage = `${process.env.NEXT_PUBLIC_FRONT_END_URL}/images/open_graph_banner.png`;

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
  robots:
    process.env.NEXT_PUBLIC_ENV === 'production'
      ? 'index, follow'
      : 'noindex, nofollow',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={roboto.className}>
      <body suppressHydrationWarning={true}>
        <ReduxProvider>
          <AuthProvider>
            <ThemeProvider>
              <FirebaseListener />
              <SnackbarProvider>{children}</SnackbarProvider>
            </ThemeProvider>
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
