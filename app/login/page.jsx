'use client';
import { Suspense, useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { FiPhone, FiArrowRight, FiCheck } from 'react-icons/fi';
import Link from 'next/link';

function LoginContent() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmResult, setConfirmResult] = useState(null);
  const { user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') || '/';

  useEffect(() => {
    if (user) router.replace(redirect);
  }, [user]);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {},
      });
    }
    return window.recaptchaVerifier;
  };

  const sendOtp = async (e) => {
    e.preventDefault();
    setError('');
    if (!phone.match(/^[6-9]\d{9}$/)) { setError('Enter a valid 10-digit Indian mobile number'); return; }
    setLoading(true);
    try {
      const verifier = setupRecaptcha();
      const result = await signInWithPhoneNumber(auth, `+91${phone}`, verifier);
      setConfirmResult(result);
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
      if (window.recaptchaVerifier) { window.recaptchaVerifier.clear(); window.recaptchaVerifier = null; }
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    if (otp.length !== 6) { setError('Enter the 6-digit OTP'); return; }
    setLoading(true);
    try {
      await confirmResult.confirm(otp);
    } catch (err) {
      setError('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <span className="text-4xl font-extrabold text-dark tracking-tight">ÁFYA</span>
            <p className="text-gray-mid text-sm tracking-widest uppercase mt-0.5">Home Needs</p>
          </Link>
        </div>

        <div className="card p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step === 'phone' || step === 'otp' ? 'bg-primary text-dark' : 'bg-gray-200'}`}>
              {step === 'otp' ? <FiCheck size={14} /> : '1'}
            </div>
            <div className={`flex-1 h-0.5 ${step === 'otp' ? 'bg-primary' : 'bg-gray-200'}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step === 'otp' ? 'bg-primary text-dark' : 'bg-gray-200 text-gray-mid'}`}>2</div>
          </div>

          {step === 'phone' ? (
            <form onSubmit={sendOtp}>
              <h2 className="text-2xl font-bold text-dark mb-1">Login / Register</h2>
              <p className="text-gray-mid text-sm mb-6">Enter your mobile number to receive OTP</p>
              <div className="mb-5">
                <label className="block text-sm font-medium text-dark mb-2">Mobile Number</label>
                <div className="flex">
                  <span className="flex items-center px-3 bg-gray-soft border border-r-0 border-gray-200 rounded-l-lg text-dark font-medium text-sm">+91</span>
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="Enter 10-digit number" className="input-field rounded-l-none" maxLength={10} />
                </div>
              </div>
              {error && <p className="text-red-500 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <button type="submit" disabled={loading || phone.length !== 10} className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? 'Sending OTP...' : <><FiPhone size={16} /> Send OTP <FiArrowRight size={16} /></>}
              </button>
              <p className="text-xs text-gray-mid text-center mt-4">By continuing, you agree to our Terms & Privacy Policy</p>
            </form>
          ) : (
            <form onSubmit={verifyOtp}>
              <h2 className="text-2xl font-bold text-dark mb-1">Verify OTP</h2>
              <p className="text-gray-mid text-sm mb-6">Enter the 6-digit OTP sent to +91 {phone}</p>
              <div className="mb-5">
                <label className="block text-sm font-medium text-dark mb-2">OTP</label>
                <input type="tel" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter 6-digit OTP" className="input-field text-center text-2xl tracking-[0.5em] font-bold" maxLength={6} />
              </div>
              {error && <p className="text-red-500 text-sm mb-4 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
              <button type="submit" disabled={loading || otp.length !== 6} className="btn-primary w-full py-3 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? 'Verifying...' : 'Verify & Login'}
              </button>
              <button type="button" onClick={() => { setStep('phone'); setOtp(''); setError(''); }} className="w-full text-center text-secondary text-sm mt-3 hover:underline">
                Change Number
              </button>
            </form>
          )}
        </div>
        <div id="recaptcha-container" />
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <LoginContent />
    </Suspense>
  );
}
