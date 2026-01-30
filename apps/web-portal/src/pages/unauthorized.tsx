import Link from 'next/link';

export default function Unauthorized() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-600 to-orange-700 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">401</h1>
        <h2 className="text-3xl font-semibold mb-4">Unauthorized Access</h2>
        <p className="text-xl mb-8">You don't have permission to access this page.</p>
        <Link href="/" className="px-6 py-3 bg-white text-yellow-600 rounded font-semibold hover:bg-gray-100">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
