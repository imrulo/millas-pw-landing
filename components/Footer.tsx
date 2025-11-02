'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-premium-black dark:bg-premium-navy text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-lg mb-2">
              Made with ❤️ by <span className="text-premium-gold">imrulo.eth</span>
            </p>
            <p className="text-sm text-gray-500">
              © {currentYear} All rights reserved.
            </p>
          </div>

          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="grid md:grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-semibold text-premium-gold mb-3">Legal Notice</h4>
                <p className="text-gray-400">
                  This is a domain landing page for sale purposes only. No active services are implied.
                  Domain availability may change.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-premium-gold mb-3">Privacy</h4>
                <p className="text-gray-400">
                  We respect your privacy — no cookies, no tracking, no analytics. GDPR compliant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

