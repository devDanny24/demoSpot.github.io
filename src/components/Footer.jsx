import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Opening Announcement */}
          <div className="mb-8 rounded-xl bg-gradient-to-r from-primary to-secondary p-8 shadow-xl">
            <h3 className="mb-2 text-3xl font-bold md:text-4xl">Grand Opening Weekend</h3>
            <p className="text-xl font-medium md:text-2xl">Coming Soon!</p>
            <p className="mt-4 text-lg opacity-90">Stay tuned for the exact date announcement</p>
          </div>

          {/* Contact Info */}
          <div className="mb-8 space-y-4 text-gray-300">
            <div className="flex items-center justify-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>123 Delicious Street, Food City, FC 12345</span>
            </div>

            <div className="flex items-center justify-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@demospot.com</span>
            </div>

            <div className="flex items-center justify-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>(555) 123-4567</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} DemoSpot Restaurant. All rights reserved.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Made with ❤️ and delicious ingredients
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
