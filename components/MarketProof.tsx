'use client'

import { motion } from 'framer-motion'

export function MarketProof() {
  return (
    <section className="py-16 bg-white dark:bg-premium-navy border-y border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">
            As Seen On
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 dark:opacity-40">
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              NameBio
            </span>
            <span className="text-gray-400">•</span>
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Afternic
            </span>
            <span className="text-gray-400">•</span>
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Sedo
            </span>
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            Featured alongside comparable premium domain sales
          </p>
        </motion.div>
      </div>
    </section>
  )
}

