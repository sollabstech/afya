export const MOCK_PRODUCTS = [
  { id: 'p1', name: 'LEGO Classic Creative Bricks', category: 'toys', brand: 'LEGO', price: 1299, originalPrice: 1799, rating: 4.7, reviews: 342, emoji: '🧱', trending: true, flashSale: false, weight: '500g set' },
  { id: 'p2', name: 'Barbie Dreamhouse Playset', category: 'toys', brand: 'Mattel', price: 3499, originalPrice: 4999, rating: 4.5, reviews: 189, emoji: '🏠', trending: true, flashSale: true },
  { id: 'p3', name: 'Hot Wheels 20-Car Pack', category: 'toys', brand: 'Hot Wheels', price: 699, originalPrice: 999, rating: 4.8, reviews: 512, emoji: '🚗', trending: false, flashSale: true },
  { id: 'p4', name: 'Organic Basmati Rice 5kg', category: 'foods', brand: 'Nature Fresh', price: 449, originalPrice: 549, rating: 4.6, reviews: 203, emoji: '🍚', trending: true, flashSale: false, weight: '5 kg' },
  { id: 'p5', name: 'Cold Pressed Coconut Oil', category: 'foods', brand: 'KLF Nirmal', price: 299, originalPrice: 399, rating: 4.4, reviews: 87, emoji: '🥥', trending: false, flashSale: true, weight: '500 ml' },
  { id: 'p6', name: 'Bosch 1000W Mixer Grinder', category: 'appliances', brand: 'Bosch', price: 3999, originalPrice: 5499, rating: 4.7, reviews: 654, emoji: '🔌', trending: true, flashSale: false },
  { id: 'p7', name: 'Philips Air Fryer 4.1L', category: 'appliances', brand: 'Philips', price: 6999, originalPrice: 9999, rating: 4.8, reviews: 1203, emoji: '🍳', trending: true, flashSale: true },
  { id: 'p8', name: 'Maggi 2-Minute Noodles (Pack of 12)', category: 'supermarket', brand: 'Nestle', price: 188, originalPrice: 216, rating: 4.5, reviews: 2341, emoji: '🍜', trending: false, flashSale: true, weight: '12×70g' },
  { id: 'p9', name: 'Amul Butter 500g', category: 'supermarket', brand: 'Amul', price: 249, originalPrice: 270, rating: 4.9, reviews: 876, emoji: '🧈', trending: true, flashSale: false, weight: '500 g' },
  { id: 'p10', name: 'Surf Excel Matic 4kg', category: 'supermarket', brand: 'HUL', price: 399, originalPrice: 480, rating: 4.6, reviews: 445, emoji: '🧺', trending: false, flashSale: false, weight: '4 kg' },
  { id: 'p11', name: 'Nerf Elite 2.0 Blaster', category: 'toys', brand: 'Nerf', price: 1599, originalPrice: 2199, rating: 4.6, reviews: 231, emoji: '🔫', trending: true, flashSale: true },
  { id: 'p12', name: 'Tata Salt 1kg', category: 'supermarket', brand: 'Tata', price: 25, originalPrice: 28, rating: 4.9, reviews: 1890, emoji: '🧂', trending: false, flashSale: false, weight: '1 kg' },
  { id: 'p13', name: 'Prestige Pressure Cooker 5L', category: 'appliances', brand: 'Prestige', price: 1799, originalPrice: 2499, rating: 4.7, reviews: 789, emoji: '🥘', trending: false, flashSale: true },
  { id: 'p14', name: 'UNO Card Game', category: 'toys', brand: 'Mattel', price: 299, originalPrice: 399, rating: 4.8, reviews: 1123, emoji: '🃏', trending: true, flashSale: false },
  { id: 'p15', name: 'Britannia Bourbon Biscuits (Pack of 6)', category: 'foods', brand: 'Britannia', price: 84, originalPrice: 96, rating: 4.7, reviews: 567, emoji: '🍪', trending: false, flashSale: true, weight: '6×100g' },
  { id: 'p16', name: 'Dettol Hand Wash 250ml', category: 'supermarket', brand: 'Dettol', price: 89, originalPrice: 110, rating: 4.8, reviews: 934, emoji: '🧼', trending: false, flashSale: false, weight: '250 ml' },
];

export const COMBO_OFFERS = [
  { id: 'c1', title: 'Breakfast Combo', desc: 'Butter + Bread + Jam', price: 299, originalPrice: 399, emoji: '🥞', badge: '25% OFF', items: ['Amul Butter', 'Bread', 'Strawberry Jam'] },
  { id: 'c2', title: 'Kids Fun Pack', desc: 'LEGO + UNO + Nerf', price: 2499, originalPrice: 3499, emoji: '🎁', badge: '28% OFF', items: ['LEGO Set', 'UNO Card Game', 'Nerf Blaster'] },
  { id: 'c3', title: 'Kitchen Starter', desc: 'Cooker + Mixer + Pan', price: 5999, originalPrice: 8499, emoji: '🍳', badge: '30% OFF', items: ['Pressure Cooker', 'Mixer Grinder', 'Non-stick Pan'] },
  { id: 'c4', title: 'Snack Box', desc: 'Maggi + Biscuits + Juice', price: 249, originalPrice: 349, emoji: '🍿', badge: '28% OFF', items: ['Maggi 6pk', 'Bourbon Biscuits', 'Real Juice'] },
];

export const NEW_ARRIVALS = [
  { id: 'n1', name: 'Smart Air Purifier 360°', category: 'appliances', brand: 'Philips', price: 8999, originalPrice: 12999, emoji: '💨', rating: 4.6, reviews: 34, trending: false, flashSale: false, isNew: true },
  { id: 'n2', name: 'Organic Honey 500g', category: 'foods', brand: 'Dabur', price: 349, originalPrice: 449, emoji: '🍯', rating: 4.8, reviews: 12, trending: false, flashSale: false, isNew: true, weight: '500 g' },
  { id: 'n3', name: 'RC Monster Truck', category: 'toys', brand: 'Dickie', price: 1999, originalPrice: 2799, emoji: '🚙', rating: 4.5, reviews: 8, trending: false, flashSale: false, isNew: true },
  { id: 'n4', name: 'Quinoa 1kg Pack', category: 'foods', brand: 'True Elements', price: 499, originalPrice: 649, emoji: '🌾', rating: 4.7, reviews: 21, trending: false, flashSale: false, isNew: true, weight: '1 kg' },
  { id: 'n5', name: 'Foam Building Blocks 50pc', category: 'toys', brand: 'Funskool', price: 899, originalPrice: 1199, emoji: '🧩', rating: 4.4, reviews: 15, trending: false, flashSale: false, isNew: true },
  { id: 'n6', name: 'Electric Kettle 1.5L', category: 'appliances', brand: 'Butterfly', price: 1299, originalPrice: 1799, emoji: '☕', rating: 4.6, reviews: 44, trending: false, flashSale: false, isNew: true, weight: '1.5 L' },
];

export const COUPONS = [
  { code: 'AYFA10', discount: 10, type: 'percent', minOrder: 299, desc: '10% off on orders above ₹299' },
  { code: 'FIRST50', discount: 50, type: 'flat', minOrder: 499, desc: '₹50 off on your first order' },
  { code: 'SAVE100', discount: 100, type: 'flat', minOrder: 999, desc: '₹100 off on orders above ₹999' },
];

export const BRANDS = [
  { name: 'LEGO', emoji: '🧱', color: 'bg-red-100' },
  { name: 'Philips', emoji: '💡', color: 'bg-blue-100' },
  { name: 'Nestle', emoji: '🍫', color: 'bg-yellow-100' },
  { name: 'Amul', emoji: '🧈', color: 'bg-orange-100' },
  { name: 'Bosch', emoji: '🔧', color: 'bg-gray-100' },
  { name: 'Mattel', emoji: '🎮', color: 'bg-purple-100' },
];
