'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    question: 'Why is this domain valuable?',
    answer:
      'Millas.pw combines a memorable, brandable name with a tech-forward .pw extension. It has strong SEO potential, cross-industry versatility (SaaS, logistics, tech startups), and aligns perfectly with modern digital branding trends. Premium domains appreciate over time and provide instant credibility.',
  },
  {
    question: 'Who benefits most from owning it?',
    answer:
      'Tech startups, SaaS companies, transportation/logistics platforms, AI ventures, fitness tech apps, and venture capital firms. Any brand seeking a short, memorable domain that conveys movement, measurement, or innovation would benefit from this premium asset.',
  },
  {
    question: 'How do I make an offer?',
    answer:
      'Contact us via WhatsApp (https://wa.link/6difl3) or email (imrulo.eth@proton.me) with your offer. We review all inquiries promptly and can discuss pricing, payment terms, and the transfer process. Serious buyers receive priority attention.',
  },
  {
    question: 'How is ownership transferred securely?',
    answer:
      'All transactions are processed through Escrow.com, the industry standard for domain transfers. Your payment is held securely in escrow until domain ownership is successfully transferred to your account. This protects both buyer and seller.',
  },
  {
    question: 'What happens after purchase?',
    answer:
      'Once payment is confirmed, we initiate the domain transfer process. You\'ll receive transfer instructions, and typically within 24-48 hours (depending on registrar), the domain will be in your account. We provide full support throughout the process.',
  },
  {
    question: 'Is this a one-time opportunity?',
    answer:
      'Yes. Premium domains like this are unique digital assets. Once sold, this opportunity is gone forever. High-interest assets often receive multiple inquiries, so we recommend acting quickly if you\'re serious about acquiring Millas.pw.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-premium-ivory dark:bg-premium-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-premium-navy dark:text-premium-ivory">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need to know about acquiring this premium domain
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-premium-navy rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-premium-ivory/50 dark:hover:bg-white/5 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-lg text-premium-navy dark:text-premium-ivory pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-premium-gold transform transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6 text-gray-600 dark:text-gray-300"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

