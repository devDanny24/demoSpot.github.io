import { motion } from 'framer-motion'
import logoWhite from '../assets/logos/logo-white.png'
import splatterImg from '../assets/images/splatter-2.png'
import splatterImg2 from '../assets/images/splat-white-3.png'

const Quote = () => {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-16 md:py-24">
      {/* Decorative splatter — top left */}
      <img
        src={splatterImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-14 -top-28 h-44 w-auto opacity-20 invert md:-left-20 md:-top-36 md:h-60 lg:h-72"
      />
      {/* Decorative splatter — bottom right */}
      <img
        src={splatterImg2}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -bottom-20 h-44 w-auto opacity-20 md:-right-20 md:-bottom-28 md:h-60 lg:h-72"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-1"
        >
          <p className="text-2xl font-body font-medium text-white md:text-3xl lg:text-4xl">
            No es solo comida.
          </p>
          <p className="text-2xl font-body font-medium text-white md:text-3xl lg:text-4xl">
            No es solo un lugar.
          </p>
          <p className="text-2xl font-body font-bold text-white md:text-3xl lg:text-4xl">
            Es un spot que vas a querer repetir.
          </p>
        </motion.div>

        <motion.img
          src={logoWhite}
          alt="El Spot"
          className="mx-auto mt-10 h-24 w-auto md:mt-12 md:h-34 lg:h-40"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </div>
    </section>
  )
}

export default Quote
