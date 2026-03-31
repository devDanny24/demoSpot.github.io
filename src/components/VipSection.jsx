import { motion } from 'framer-motion'

const VipSection = () => {
  return (
    <section id="vip" className="bg-black px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="mb-6 text-left text-2xl font-extrabold text-white whitespace-nowrap md:mb-8 md:text-3xl lg:text-4xl">
              Sé parte de nuestra{' '}
              <span style={{ color: '#F5A800' }}>lista VIP</span>
            </h2>

            <ul className="space-y-3 text-lg text-white md:text-xl lg:text-2xl">
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                Combo Gratis en apertura
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                Tarjeta de puntos para canjes
              </li>
            </ul>
          </div>

          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSd0o5GLFMzwVUJ4D9B5j6030nIoF8pI6lc9diVImjQBUS2hew/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="self-end inline-block whitespace-nowrap rounded-full bg-white px-10 py-4 font-heading text-4xl tracking-tight uppercase transition-opacity hover:opacity-90 md:text-5xl"
            style={{ fontWeight: 900 }}
          >
            <span style={{ color: '#EF8371' }}>Quiero mi </span>
            <span style={{ color: '#F4BD12' }}>acceso VIP</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default VipSection
