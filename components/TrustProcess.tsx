'use client'

import { motion } from 'framer-motion'

export function TrustProcess() {
  return (
    <section className="py-24 bg-white dark:bg-premium-navy">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-premium-navy dark:text-premium-ivory">
              Secure Transaction Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Your peace of mind is our priority. We use industry-standard escrow services
              to ensure a safe, transparent transaction.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Escrow Process */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-premium-ivory dark:bg-premium-black p-8 rounded-xl shadow-lg"
            >
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-2xl font-bold mb-4 text-premium-navy dark:text-premium-ivory">
                Escrow.com Protection
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                All transactions are processed through Escrow.com, the industry leader
                in secure domain transfers. Your funds are protected until ownership
                is successfully transferred.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-premium-gold">✓</span>
                  <span>Verified buyer protection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-premium-gold">✓</span>
                  <span>Secure payment processing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-premium-gold">✓</span>
                  <span>Automated ownership transfer</span>
                </li>
              </ul>
            </motion.div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-premium-ivory dark:bg-premium-black p-8 rounded-xl shadow-lg"
            >
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-2xl font-bold mb-4 text-premium-navy dark:text-premium-ivory">
                Proven Experience
              </h3>
              <blockquote className="text-gray-600 dark:text-gray-300 italic mb-4">
                &quot;Flawless acquisition experience — fast, secure, transparent.
                The escrow process made everything seamless.&quot;
              </blockquote>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                — Previous Domain Buyer
              </p>
            </motion.div>
          </div>

          {/* Portfolio Offer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-premium-gold/10 border-2 border-premium-gold rounded-xl p-6 text-center"
          >
            <p className="text-lg font-semibold text-premium-navy dark:text-premium-ivory mb-2">
              💎 Interested in Multiple Domains?
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Ask about bundle pricing when contacting us. We offer portfolio deals
              for serious investors and brands looking to secure multiple premium domains.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

