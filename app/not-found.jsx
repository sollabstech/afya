import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl mb-4">🔍</p>
      <h1 className="text-3xl font-bold text-dark mb-2">Page Not Found</h1>
      <p className="text-gray-mid mb-6">The page you're looking for doesn't exist.</p>
      <Link href="/" className="btn-primary">Go Home</Link>
    </div>
  );
}
