import { motion } from 'framer-motion'
import splatter1 from '../assets/images/splat-sauce.png'
import splatter2 from '../assets/images/splatter-1.png'

const Teaser = () => {
  return (
    <section className="relative overflow-hidden bg-brand-salmon px-10 pt-16 pb-4 md:px-16 md:pt-24 md:pb-10">
      {/* Watermark — center-left mascot */}
      <img
        src={splatter1}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-2 h-32 w-auto md:-left-24 md:top-0 md:h-40 lg:-left-36 lg:-top-4 lg:h-60"
        style={{ opacity: 0.04 }}
      />
      {/* Watermark — bottom-right mascot */}
      <img
        src={splatter2}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 bottom-4 h-36 w-auto md:-right-12 md:h-44 lg:-right-16 lg:h-64"
        style={{ opacity: 0.04 }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading font-bold text-[2rem] leading-[1.15] text-white uppercase sm:text-4xl md:text-5xl lg:text-6xl flex flex-col gap-2 md:gap-3"
        >
          <span>¿Está por llegar algo que te</span>
          <span>va a hacer</span>
          <span className="text-black">chuparte los dedos...</span>
          <span>y todavía no sabes qué es.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-xl font-body font-semibold text-white/90 md:mt-16 md:text-2xl"
        >
          ¿Quieres ser de los primeros en enterarte?
        </motion.p>

        {/* Double chevron */}
        <motion.a
          href="#vip"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-12 inline-flex flex-col items-center animate-bounce"
        >
          <svg className="h-8 w-8 text-black md:h-10 md:w-10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <svg className="-mt-4 h-8 w-8 text-black md:-mt-5 md:h-10 md:w-10" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.a>
      </div>
    </section>
  )
}

export default Teaser
