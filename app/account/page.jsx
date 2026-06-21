'use client';
import { Suspense, useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { saveUserProfile } from '@/lib/firestore';
import { FiUser, FiPackage, FiHeart, FiLogOut, FiEdit2, FiSave, FiPhone } from 'react-icons/fi';
import Link from 'next/link';

const TABS = [
  { key: 'profile', label: 'Profile', icon: FiUser },
  { key: 'orders', label: 'Orders', icon: FiPackage },
  { key: 'wishlist', label: 'Wishlist', icon: FiHeart },
];

function AccountContent() {
  const { user, profile, loading, logout, setProfile } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') || 'profile');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [saving, setSaving] = useState(false);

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

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-6">My Account</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <div className="card p-4">
            <div className="flex flex-col items-center text-center mb-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-dark mb-2">
                {profile?.name?.[0]?.toUpperCase() || user.phoneNumber?.[3] || 'U'}
              </div>
              <p className="font-bold text-dark">{profile?.name || 'User'}</p>
              <p className="text-xs text-gray-mid flex items-center gap-1 mt-0.5"><FiPhone size={10} /> {user.phoneNumber}</p>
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

        <div className="md:col-span-3">
          {tab === 'profile' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-dark text-lg">Personal Information</h2>
                <button onClick={() => editing ? handleSave() : setEditing(true)} className={editing ? 'btn-primary flex items-center gap-2' : 'btn-outline flex items-center gap-2'}>
                  {editing ? <><FiSave size={14} />{saving ? 'Saving...' : 'Save'}</> : <><FiEdit2 size={14} />Edit</>}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Full Name', placeholder: 'Your full name' },
                  { key: 'email', label: 'Email Address', placeholder: 'your@email.com' },
                  { key: 'address', label: 'Default Address', placeholder: 'Your delivery address', full: true },
                ].map(f => (
                  <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="block text-sm font-medium text-dark mb-1">{f.label}</label>
                    {editing ? (
                      <input type="text" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="input-field" />
                    ) : (
                      <p className="px-4 py-2.5 bg-gray-soft rounded-lg text-sm text-dark">{form[f.key] || <span className="text-gray-mid italic">Not set</span>}</p>
                    )}
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Phone Number</label>
                  <p className="px-4 py-2.5 bg-gray-soft rounded-lg text-sm text-gray-mid">{user.phoneNumber}</p>
                </div>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="card p-6">
              <h2 className="font-bold text-dark text-lg mb-4">My Orders</h2>
              <div className="text-center py-12">
                <p className="text-5xl mb-3">📦</p>
                <p className="font-semibold text-dark mb-1">No orders yet</p>
                <p className="text-gray-mid text-sm mb-4">Start shopping to see your orders here</p>
                <Link href="/categories" className="btn-primary">Shop Now</Link>
              </div>
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="card p-6">
              <h2 className="font-bold text-dark text-lg mb-4">My Wishlist</h2>
              <div className="text-center py-12">
                <p className="text-5xl mb-3">❤️</p>
                <p className="font-semibold text-dark mb-1">Your wishlist is empty</p>
                <p className="text-gray-mid text-sm mb-4">Save items you love for later</p>
                <Link href="/categories" className="btn-primary">Explore Products</Link>
              </div>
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
