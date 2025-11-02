'use client'

import { motion } from 'framer-motion'

export function Provenance() {
  return (
    <section className="py-16 bg-gradient-to-br from-premium-gold/10 to-premium-gold/5 dark:from-premium-gold/5 dark:to-premium-gold/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="bg-white/80 dark:bg-premium-navy/80 backdrop-blur-sm rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-premium-navy dark:text-premium-ivory">
              Domain History & Provenance
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Originally registered with careful consideration, this domain has remained privately held
              — now exclusively available for acquisition. <span className="text-premium-gold font-semibold">Millas.pw</span> represents
              a unique opportunity to secure a premium digital asset with strong brand potential and
              market versatility.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

