import { motion } from 'framer-motion'
import locationTeaser from '../assets/images/location-teaser.png'
import logoBlack from '../assets/logos/logo-white.png'
import logoFullWhite from '../assets/logos/logofullwhite.png'
import whatsappIcon from '../assets/icons/whatsapp-outline.png'
import facebookIcon from '../assets/icons/facebook-outline.png'
import instagramIcon from '../assets/icons/instagram-outline.png'

const socialLinks = [
  { icon: whatsappIcon, alt: 'WhatsApp', url: 'https://wa.me/50661301810' },
  { icon: facebookIcon, alt: 'Facebook', url: 'https://www.facebook.com/share/1CYzQV3afX/' },
  { icon: instagramIcon, alt: 'Instagram', url: 'https://www.instagram.com/culturamacr?igsh=b3NjN3VhYnl1OTdz&utm_source=qr' },
]

const ComingSoon = () => {
  return (
    <section className="relative w-full">
      <div className="relative">
        <img
          src={locationTeaser}
          alt="Ubicación El Spot"
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="lazy"
        />

        {/* Content over the image */}
        <div className="relative flex flex-col min-h-[55vh] md:min-h-[65vh] lg:min-h-[70vh]">
          {/* MUY PRONTO — centered */}
          <div className="flex flex-1 items-center justify-center">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block border-b-4 border-white font-heading font-bold text-6xl tracking-wider text-white uppercase md:text-7xl lg:text-8xl"
            >
              Muy pronto
            </motion.span>
          </div>

          {/* Footer — gold bg with smoke overlay */}
          <div className="relative" style={{ backgroundColor: '#F4BD12' }}>
            {/* Smoke from location-teaser overlaying the gold footer */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 md:h-full overflow-hidden">
              <img
                src={locationTeaser}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-bottom opacity-60"
              />
              {/* Fade to gold on mobile */}
              <div
                className="absolute inset-0 md:hidden"
                style={{ background: 'linear-gradient(to bottom, transparent 0%, #F4BD12 80%)' }}
              />
            </div>
            <div className="relative z-10 px-6 py-4 md:px-10 md:py-5">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
                <div className="text-center md:text-left">
                  <p className="mb-4 text-xl font-extrabold text-white md:text-2xl">
                    Un spot que vas a querer repetir.
                  </p>
                  <div className="flex items-center justify-center gap-4 md:justify-start">
                    {socialLinks.map((s) => (
                      <a
                        key={s.alt}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-opacity hover:opacity-70"
                      >
                        <img
                          src={s.icon}
                          alt={s.alt}
                          className="h-7 w-7"
                        />
                      </a>
                    ))}
                  </div>
                </div>
                <img
                  src={logoFullWhite}
                  alt="El Spot"
                  className="h-16 w-auto md:hidden"
                />
                <img
                  src={logoBlack}
                  alt="El Spot"
                  className="hidden h-20 w-auto md:block"
                />
              </div>
              <div className="mt-3 pt-2">
                <p className="text-xs italic text-white/40">
                  {new Date().getFullYear()} &copy; Todos los derechos reservados - Agencia de marketing Culturamacr
                </p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ComingSoon
