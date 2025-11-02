import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-premium-navy dark:bg-premium-black">
      <div className="text-center px-4">
        <h1 className="text-9xl font-bold text-premium-gold mb-4">404</h1>
        <h2 className="text-3xl font-bold text-white mb-4">Domain Not Found</h2>
        <p className="text-gray-300 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. But the domain you came for is still available!
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-premium-gold hover:bg-premium-gold/90 text-premium-navy font-semibold px-8 py-4 rounded-lg transition-all transform hover:scale-105"
        >
          Return to Home
        </Link>
      </div>
    </div>
  )
}

