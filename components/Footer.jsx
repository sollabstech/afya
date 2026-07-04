import Link from 'next/link';
import { FiInstagram, FiFacebook, FiTwitter, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <span className="text-primary font-extrabold text-2xl tracking-tight">ÁFYA</span>
            <p className="text-gray-400 text-xs tracking-widest uppercase mt-0.5">Home Needs</p>
          </div>
          <p className="text-sm text-gray-400 mb-4">Your trusted one-stop shop for toys, foods, home appliances, and all your daily needs.</p>
          <div className="flex gap-3">
            {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-primary hover:text-dark transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[['Home', '/'], ['Categories', '/categories'], ['Deals', '/categories?filter=deals'], ['New Arrivals', '/categories?filter=new'], ['Best Sellers', '/categories?filter=bestseller']].map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-primary transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 className="text-white font-semibold mb-4">My Account</h4>
          <ul className="space-y-2 text-sm">
            {[['Login / Register', '/login'], ['My Orders', '/orders'], ['My Cart', '/cart'], ['Wishlist', '/account?tab=wishlist'], ['Loyalty Points', '/account?tab=loyalty'], ['Support Centre', '/support']].map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-primary transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <FiMapPin size={14} className="text-primary mt-0.5 flex-shrink-0" />
              <span>AYFA Home Needs, Your City, India</span>
            </li>
            <li className="flex items-center gap-2">
              <FiPhone size={14} className="text-primary flex-shrink-0" />
              <a href="tel:+919999999999" className="hover:text-primary transition-colors">+91 99999 99999</a>
            </li>
            <li className="flex items-center gap-2">
              <FiMail size={14} className="text-primary flex-shrink-0" />
              <a href="mailto:support@ayfa.in" className="hover:text-primary transition-colors">support@ayfa.in</a>
            </li>
          </ul>
          <div className="mt-4 p-3 bg-gray-800 rounded-xl text-xs text-gray-400">
            <span className="text-primary font-semibold">Customer Support:</span><br />
            Mon–Sat, 9 AM to 6 PM
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 px-4 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} ÁFYA Home Needs. All rights reserved. | Made with ❤️ in India</p>
      </div>
    </footer>
  );
}
