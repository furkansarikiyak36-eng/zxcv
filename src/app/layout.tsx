import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PlayerProvider from '@/components/PlayerProvider';
import { appConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: appConfig.name,
  description: 'Meditation & wellness app — starter kit. For educational purposes; not medical advice.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#6366f1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <PlayerProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-screen-lg flex-1 px-4 pb-28 pt-20">{children}</main>
          <Footer />
        </PlayerProvider>
      </body>
    </html>
  );
}
