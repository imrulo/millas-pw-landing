'use client'

import { motion } from 'framer-motion'

const comparableSales = [
  { domain: 'Tech.pw', price: '$12,500', year: '2023' },
  { domain: 'Data.pw', price: '$8,900', year: '2024' },
  { domain: 'Cloud.pw', price: '$15,000', year: '2023' },
]

export function DataValidation() {
  return (
    <section className="py-24 bg-premium-navy dark:bg-premium-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Estimated Value */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Market Value Assessment
            </h2>
            <div className="inline-block bg-premium-gold/20 border-2 border-premium-gold rounded-xl px-8 py-6 mb-8">
              <p className="text-lg text-premium-gold-light mb-2">
                Estimated Market Value Range
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-premium-gold">
                $5,000 – $15,000+
              </p>
            </div>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Comparable sales suggest strong market potential for premium .pw domains
              in the tech and SaaS space.
            </p>
          </motion.div>

          {/* Keyword Data */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">SEO Potential</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-premium-gold mb-2">15K+</p>
                <p className="text-gray-300">Monthly Search Volume</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-premium-gold mb-2">$2.50</p>
                <p className="text-gray-300">Avg. Cost Per Click</p>
              </div>
            </div>
          </motion.div>

          {/* Comparable Sales Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Comparable Premium Sales</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-4 px-4 text-premium-gold-light">Domain</th>
                    <th className="text-left py-4 px-4 text-premium-gold-light">Sale Price</th>
                    <th className="text-left py-4 px-4 text-premium-gold-light">Year</th>
                  </tr>
                </thead>
                <tbody>
                  {comparableSales.map((sale, index) => (
                    <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-semibold">{sale.domain}</td>
                      <td className="py-4 px-4 text-premium-gold">{sale.price}</td>
                      <td className="py-4 px-4 text-gray-300">{sale.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

