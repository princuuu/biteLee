// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartButton } from '@/components/cart/CartButton';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { AuthProvider } from '@/components/providers/AuthProvider'; // 👈 Make sure this path matches your file structure

export const metadata: Metadata = {
  title: 'BiteLee',
  description: 'A modern nutrition-first food delivery and macro tracking experience.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <AuthProvider>
          {children}
          <CartButton />
          <CartDrawer />
        </AuthProvider>
      </body>
    </html>
  );
}
