import './globals.css';
import { Suspense } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';

export const metadata = {
  title: 'AYFA Home Needs - Toys, Foods, Appliances & More',
  description: 'Shop Toys, Foods, Home Appliances, and Supermarket Items at the best prices. Fast delivery, great deals.',
  keywords: 'AYFA, home needs, toys, foods, appliances, supermarket, online shopping',
  manifest: '/manifest.webmanifest',
  themeColor: '#F7D000',
  icons: {
    icon: '/fac.png',
    shortcut: '/fac.png',
    apple: '/fac.png',
  },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'ÁFYA' },
  openGraph: {
    title: 'AYFA Home Needs',
    description: 'Your one-stop shop for home needs',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ÁFYA" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="min-h-screen bg-gray-soft">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <Suspense><Navbar /></Suspense>
              <main className="pb-16 md:pb-0">{children}</main>
              <BottomNav />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
        <script dangerouslySetInnerHTML={{
          __html: `if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'))}`
        }} />
      </body>
    </html>
  );
}
