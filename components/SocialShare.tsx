'use client'

import { motion } from 'framer-motion'

const DOMAIN_NAME = 'Millas.pw'

export function SocialShare() {
  // Use environment variable for SSR consistency, fallback to default
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://millas.pw'
  
  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out this premium domain: ${DOMAIN_NAME}`)}&url=${encodeURIComponent(baseUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(baseUrl)}`,
  }
  return (
    <section className="py-16 bg-white dark:bg-premium-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-premium-navy dark:text-premium-ivory">
            Share This Opportunity
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Know someone who might be interested? Help us spread the word about this premium domain.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href={shareLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share on X
            </a>

            <a
              href={shareLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#0A66C2] hover:bg-[#095195] text-white font-semibold px-6 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Share on LinkedIn
            </a>
          </div>

          {/* OG Preview */}
          <div className="mt-12 bg-premium-ivory dark:bg-premium-black rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Preview:</p>
            <div className="bg-white dark:bg-premium-navy rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-400 mb-1">millas.pw</p>
              <h4 className="font-bold text-premium-navy dark:text-premium-ivory mb-1">
                Acquire {DOMAIN_NAME} — Premium Domain
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Secure {DOMAIN_NAME} — Premium domain with strong SEO potential and brand authority.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

