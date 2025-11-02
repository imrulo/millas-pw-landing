'use client'

import { motion } from 'framer-motion'

const useCases = [
  {
    industry: 'AI Startup',
    application: 'Build instant authority and visibility with a memorable tech-forward domain',
    benefit: 'Stand out in competitive AI space',
  },
  {
    industry: 'SaaS Brand',
    application: 'Dominate your niche with a memorable name that conveys movement and innovation',
    benefit: 'Strong SEO foundation from day one',
  },
  {
    industry: 'Transportation Platform',
    application: 'Perfect for ride-sharing, logistics, or mobility services',
    benefit: 'Semantic alignment with distance/travel',
  },
  {
    industry: 'Venture Capital',
    application: 'Anchor your digital presence in trust and premium positioning',
    benefit: 'Professional, credible brand image',
  },
  {
    industry: 'Fitness/Tech',
    application: 'Ideal for running apps, distance tracking, or measurement platforms',
    benefit: 'Natural connection to movement metrics',
  },
  {
    industry: 'E-commerce Tech',
    application: 'Launch your marketplace or delivery platform with instant brand recognition',
    benefit: 'Short, memorable, brandable domain',
  },
]

export function UseCases() {
  return (
    <section className="py-24 bg-premium-ivory dark:bg-premium-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-premium-navy dark:text-premium-ivory">
              Strategic Applications
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover how <span className="text-premium-gold font-semibold">Millas.pw</span> can elevate
              your brand across multiple industries
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-premium-navy rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-premium-gold/20 dark:bg-premium-gold/10">
                <tr>
                  <th className="text-left py-4 px-6 font-bold text-premium-navy dark:text-premium-ivory">
                    Industry
                  </th>
                  <th className="text-left py-4 px-6 font-bold text-premium-navy dark:text-premium-ivory">
                    Strategic Application & Benefit
                  </th>
                </tr>
              </thead>
              <tbody>
                {useCases.map((useCase, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-premium-ivory/50 dark:hover:bg-white/5 transition-colors"
                  >
                    <td className="py-6 px-6 font-semibold text-premium-navy dark:text-premium-ivory">
                      {useCase.industry}
                    </td>
                    <td className="py-6 px-6 text-gray-600 dark:text-gray-300">
                      <p className="mb-2">{useCase.application}</p>
                      <p className="text-sm text-premium-gold font-medium">{useCase.benefit}</p>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

