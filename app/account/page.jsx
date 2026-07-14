'use client';
import { Suspense, useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { saveUserProfile } from '@/lib/firestore';
import { FiUser, FiPackage, FiHeart, FiLogOut, FiEdit2, FiSave, FiPhone, FiMapPin, FiGift, FiStar, FiCopy, FiCheck } from 'react-icons/fi';
import Link from 'next/link';

const TABS = [
  { key: 'profile', label: 'Profile', icon: FiUser },
  { key: 'orders', label: 'Orders', icon: FiPackage },
  { key: 'addresses', label: 'Addresses', icon: FiMapPin },
  { key: 'loyalty', label: 'Loyalty', icon: FiStar },
  { key: 'wishlist', label: 'Wishlist', icon: FiHeart },
];

const MOCK_ADDRESSES = [
  { id: 'a1', label: 'Home', line1: '123 Main Street', city: 'Chennai', state: 'Tamil Nadu', pincode: '600001', isDefault: true },
  { id: 'a2', label: 'Office', line1: '456 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002', isDefault: false },
];

function AccountContent() {
  const { user, profile, loading, logout, setProfile } = useAuth();
  const { items: wishlistItems, toggleWishlist } = useWishlist();
  const router = useRouter();
  const params = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') || 'profile');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const referralCode = user ? 'AFYA' + user.uid.slice(0, 6).toUpperCase() : 'AFYAXXXXXX';
  const loyaltyPoints = 240;

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [user, loading]);

  useEffect(() => {
    if (profile) setForm({ name: profile.name || '', email: profile.email || '', address: profile.address || '' });
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    await saveUserProfile(user.uid, form);
    setProfile(p => ({ ...p, ...form }));
    setEditing(false);
    setSaving(false);
  };

  const copyReferral = () => {
    navigator.clipboard?.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-6">My Account</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="card p-4">
            <div className="flex flex-col items-center text-center mb-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-dark mb-2">
                {profile?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <p className="font-bold text-dark">{profile?.name || 'User'}</p>
              <p className="text-xs text-gray-mid flex items-center gap-1 mt-0.5"><FiPhone size={10} /> {user.phoneNumber}</p>
              <div className="flex items-center gap-1 mt-2 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1">
                <FiStar size={12} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold text-yellow-700">{loyaltyPoints} pts</span>
              </div>
            </div>
            <nav className="space-y-1">
              {TABS.map(({ key, label, icon: Icon }) => (
                <button key={key} onClick={() => setTab(key)} className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === key ? 'bg-secondary text-white' : 'text-gray-mid hover:bg-gray-soft hover:text-dark'}`}>
                  <Icon size={16} /> {label}
                </button>
              ))}
              <button onClick={() => { logout(); router.push('/'); }} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                <FiLogOut size={16} /> Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-3">

          {/* Profile */}
          {tab === 'profile' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-dark text-lg">Personal Information</h2>
                <button onClick={() => editing ? handleSave() : setEditing(true)} className={editing ? 'btn-primary flex items-center gap-2' : 'btn-outline flex items-center gap-2'}>
                  {editing ? <><FiSave size={14} />{saving ? 'Saving...' : 'Save'}</> : <><FiEdit2 size={14} />Edit</>}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[{ key: 'name', label: 'Full Name', placeholder: 'Your full name' }, { key: 'email', label: 'Email Address', placeholder: 'your@email.com' }, { key: 'address', label: 'Default Address', placeholder: 'Your delivery address', full: true }].map(f => (
                  <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="block text-sm font-medium text-dark mb-1">{f.label}</label>
                    {editing ? <input type="text" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="input-field" /> : <p className="px-4 py-2.5 bg-gray-soft rounded-lg text-sm text-dark">{form[f.key] || <span className="text-gray-mid italic">Not set</span>}</p>}
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Phone Number</label>
                  <p className="px-4 py-2.5 bg-gray-soft rounded-lg text-sm text-gray-mid">{user.phoneNumber}</p>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <div className="card p-6">
              <h2 className="font-bold text-dark text-lg mb-4">My Orders</h2>
              <div className="text-center py-10">
                <p className="text-5xl mb-3">📦</p>
                <p className="font-semibold text-dark mb-1">No orders yet</p>
                <Link href="/orders" className="btn-secondary mt-3 inline-block">View All Orders</Link>
              </div>
            </div>
          )}

          {/* Addresses */}
          {tab === 'addresses' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-dark text-lg">Saved Addresses</h2>
                <button className="btn-outline text-sm flex items-center gap-1 py-2"><FiMapPin size={14} /> Add New</button>
              </div>
              <div className="space-y-3">
                {MOCK_ADDRESSES.map(addr => (
                  <div key={addr.id} className={`p-4 rounded-xl border-2 ${addr.isDefault ? 'border-secondary bg-blue-50' : 'border-gray-200'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-dark text-sm">{addr.label}</span>
                          {addr.isDefault && <span className="badge bg-secondary text-white text-[10px]">Default</span>}
                        </div>
                        <p className="text-sm text-gray-600">{addr.line1}</p>
                        <p className="text-sm text-gray-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-secondary text-xs hover:underline">Edit</button>
                        {!addr.isDefault && <button className="text-red-400 text-xs hover:underline">Delete</button>}
                      </div>
                    </div>
                    {!addr.isDefault && <button className="text-xs text-secondary mt-2 hover:underline">Set as default</button>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Loyalty & Referral */}
          {tab === 'loyalty' && (
            <div className="space-y-4">
              {/* Points */}
              <div className="card p-6">
                <h2 className="font-bold text-dark text-lg mb-4 flex items-center gap-2"><FiStar className="text-yellow-500" /> Loyalty Points</h2>
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-6 text-center mb-4">
                  <p className="text-white text-sm font-medium mb-1">Your Balance</p>
                  <p className="text-5xl font-extrabold text-white">{loyaltyPoints}</p>
                  <p className="text-yellow-100 text-sm mt-1">Points = ₹{loyaltyPoints / 10} off on next order</p>
                </div>
                <div className="space-y-2 text-sm">
                  {[['Order placed', '+50 pts', '2 days ago'], ['Order delivered', '+30 pts', '5 days ago'], ['Referral bonus', '+100 pts', '1 week ago']].map(([label, pts, time]) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div><p className="font-medium text-dark">{label}</p><p className="text-xs text-gray-mid">{time}</p></div>
                      <span className="text-green-600 font-semibold">{pts}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Referral */}
              <div className="card p-6">
                <h2 className="font-bold text-dark text-lg mb-2 flex items-center gap-2"><FiGift className="text-secondary" /> Refer & Earn</h2>
                <p className="text-sm text-gray-mid mb-4">Share your code and earn <strong>100 points</strong> for each friend who orders!</p>
                <div className="flex items-center gap-2 bg-yellow-50 border-2 border-dashed border-yellow-300 rounded-xl p-4">
                  <div className="flex-1">
                    <p className="text-xs text-gray-mid mb-0.5">Your referral code</p>
                    <p className="font-black text-2xl tracking-widest text-dark font-mono">{referralCode}</p>
                  </div>
                  <button onClick={copyReferral} className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors text-xs font-medium ${copied ? 'bg-green-100 text-green-600' : 'bg-white border border-gray-200 text-dark hover:bg-primary'}`}>
                    {copied ? <FiCheck size={18} /> : <FiCopy size={18} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <button onClick={() => { const msg = `Use my code *${referralCode}* on ÁFYA and get ₹50 off! Download: ${window.location.origin}`; window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank'); }} className="w-full mt-3 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                  📲 Share via WhatsApp
                </button>
              </div>
            </div>
          )}

          {/* Wishlist */}
          {tab === 'wishlist' && (
            <div className="card p-6">
              <h2 className="font-bold text-dark text-lg mb-4">My Wishlist ({wishlistItems.length})</h2>
              {wishlistItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-5xl mb-3">❤️</p>
                  <p className="font-semibold text-dark mb-1">Your wishlist is empty</p>
                  <p className="text-gray-mid text-sm mb-4">Tap ❤️ on any product to save it here</p>
                  <Link href="/categories" className="btn-primary">Explore Products</Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {wishlistItems.map(item => (
                    <div key={item.id} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                      <Link href={`/products/${item.id}`}>
                        <div className="bg-gray-50 h-32 flex items-center justify-center">
                          {item.image
                            ? <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
                            : <span className="text-5xl">📦</span>
                          }
                        </div>
                        <div className="p-3">
                          <p className="text-sm font-medium text-dark line-clamp-2 mb-1">{item.name}</p>
                          <p className="text-secondary font-bold text-sm">₹{item.price}</p>
                        </div>
                      </Link>
                      <div className="px-3 pb-3">
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="w-full text-xs text-red-500 border border-red-200 rounded-lg py-1.5 hover:bg-red-50 transition-colors"
                        >
                          ❤️ Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <AccountContent />
    </Suspense>
  );
}
