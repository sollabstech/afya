'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FiMessageCircle, FiPhone, FiMail, FiChevronDown, FiChevronUp, FiSend } from 'react-icons/fi';

const FAQS = [
  { q: 'How do I track my order?', a: 'Go to My Account → Orders to see live tracking of your order status.' },
  { q: 'What is the return policy?', a: 'We offer 7-day hassle-free returns on most products. Contact support to initiate a return.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 2-3 business days. Same-day delivery is available in select areas.' },
  { q: 'Can I change my order after placing it?', a: 'Orders can be modified within 1 hour of placing. Contact our support team immediately.' },
  { q: 'How do I use my loyalty points?', a: 'Loyalty points are automatically applied at checkout. 10 points = ₹1 discount.' },
  { q: 'Is Cash on Delivery available?', a: 'Yes, COD is available on orders up to ₹5000 in most pin codes.' },
];

export default function SupportPage() {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const [ticket, setTicket] = useState({ subject: '', message: '', category: 'order' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const msg = 'Hi ÁFYA Support! I need help with my order.';
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-2">Support Centre</h1>
      <p className="text-gray-mid mb-8">We're here to help! Choose how you'd like to reach us.</p>

      {/* Contact options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <button onClick={handleWhatsApp} className="card p-5 flex flex-col items-center gap-3 hover:border-green-400 border-2 border-transparent transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">📲</span>
          </div>
          <div className="text-center">
            <p className="font-semibold text-dark">WhatsApp Support</p>
            <p className="text-xs text-gray-mid">Fastest response · 9AM-9PM</p>
          </div>
        </button>

        <a href="tel:+919999999999" className="card p-5 flex flex-col items-center gap-3 hover:border-secondary border-2 border-transparent transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <FiPhone size={22} className="text-secondary" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-dark">Call Us</p>
            <p className="text-xs text-gray-mid">+91 99999 99999</p>
          </div>
        </a>

        <a href="mailto:support@ayfa.in" className="card p-5 flex flex-col items-center gap-3 hover:border-primary border-2 border-transparent transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
            <FiMail size={22} className="text-dark" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-dark">Email Support</p>
            <p className="text-xs text-gray-mid">support@ayfa.in</p>
          </div>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FAQ */}
        <div>
          <h2 className="text-xl font-bold text-dark mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-soft transition-colors">
                  <span className="font-medium text-dark text-sm pr-4">{faq.q}</span>
                  {openFaq === i ? <FiChevronUp className="text-secondary flex-shrink-0" /> : <FiChevronDown className="text-gray-mid flex-shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Raise Ticket */}
        <div>
          <h2 className="text-xl font-bold text-dark mb-4">Raise a Ticket</h2>
          {submitted ? (
            <div className="card p-8 text-center">
              <p className="text-5xl mb-3">✅</p>
              <h3 className="font-bold text-dark text-lg mb-2">Ticket Submitted!</h3>
              <p className="text-gray-mid text-sm mb-4">Our team will respond within 24 hours via WhatsApp or email.</p>
              <button onClick={() => { setSubmitted(false); setTicket({ subject: '', message: '', category: 'order' }); }} className="btn-outline">Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Category</label>
                <select value={ticket.category} onChange={e => setTicket(t => ({ ...t, category: e.target.value }))} className="input-field">
                  <option value="order">Order Issue</option>
                  <option value="payment">Payment Problem</option>
                  <option value="delivery">Delivery Issue</option>
                  <option value="product">Product Quality</option>
                  <option value="return">Return / Refund</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Subject</label>
                <input type="text" value={ticket.subject} onChange={e => setTicket(t => ({ ...t, subject: e.target.value }))} placeholder="Brief description of your issue" className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Message</label>
                <textarea value={ticket.message} onChange={e => setTicket(t => ({ ...t, message: e.target.value }))} placeholder="Describe your issue in detail..." rows={5} className="input-field resize-none" required />
              </div>
              {user && <p className="text-xs text-gray-mid">Ticket linked to: {user.phoneNumber}</p>}
              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <FiSend size={16} /> Submit Ticket
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
