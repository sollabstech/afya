export default function manifest() {
  return {
    name: 'ÁFYA Home Needs',
    short_name: 'ÁFYA',
    description: 'Shop Toys, Foods, Home Appliances & Supermarket items',
    start_url: '/',
    display: 'standalone',
    background_color: '#1C1C1C',
    theme_color: '#F7D000',
    orientation: 'portrait',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
    categories: ['shopping', 'food'],
    screenshots: [],
  };
}
