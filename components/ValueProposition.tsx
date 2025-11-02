'use client'

import { motion } from 'framer-motion'

const benefits = [
  {
    title: 'Brand Authority',
    description: 'Instant trust & credibility with a premium domain name',
    icon: '✨',
  },
  {
    title: 'SEO Advantage',
    description: 'Strong organic search potential from day one',
    icon: '🚀',
  },
  {
    title: 'Market Versatility',
    description: 'Cross-industry value for tech, SaaS, logistics & more',
    icon: '🌐',
  },
  {
    title: 'Appreciation',
    description: 'Long-term digital asset growth potential',
    icon: '📈',
  },
]

export function ValueProposition() {
  return (
    <section className="py-24 bg-premium-ivory dark:bg-premium-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-premium-navy dark:text-premium-ivory">
              Why <span className="text-premium-gold">Millas.pw</span> Matters
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              This premium domain offers more than just a web address—it&apos;s a strategic investment
              in your brand&apos;s digital future. Short, memorable, and perfectly positioned for
              tech-forward businesses.
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-premium-navy p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-premium-navy dark:text-premium-ivory">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

