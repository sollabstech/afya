import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';

export const metadata = {
  title: 'AYFA Home Needs - Toys, Foods, Appliances & More',
  description: 'Shop Toys, Foods, Home Appliances, and Supermarket Items at the best prices. Fast delivery, great deals.',
  keywords: 'AYFA, home needs, toys, foods, appliances, supermarket, online shopping',
  openGraph: {
    title: 'AYFA Home Needs',
    description: 'Your one-stop shop for home needs',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-soft">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="pb-16 md:pb-0">{children}</main>
            <BottomNav />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
