import { motion } from 'framer-motion'
import facebookIcon from '../assets/icons/facebook-outline.png'
import instagramIcon from '../assets/icons/instagram-outline.png'
import tiktokIcon from '../assets/icons/tiktok-outline.png'
import logoWatermark from '../assets/images/smoke-black.png'

const socialLinks = [
  {
    name: 'FACEBOOK',
    label: 'Síguenos en',
    icon: facebookIcon,
    url: 'https://www.facebook.com/share/1TahdivDyK/',
  },
  {
    name: 'INSTAGRAM',
    label: 'Síguenos en',
    icon: instagramIcon,
    url: 'https://www.instagram.com/el.spot.cr?igsh=MXBxeDY2dmwzY3JoeQ==',
  },
  {
    name: 'TIKTOK',
    label: 'Síguenos en',
    icon: tiktokIcon,
    url: 'https://www.tiktok.com/@elspotcr6?_r=1&_t=ZS-94zbZDLZjdA',
  },
]

const SocialMedia = () => {
  return (
    <section className="relative px-6 py-14 md:py-25 overflow-hidden">

      {/* Background watermark */}
      <img
        src={logoWatermark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-44 -left-32 h-48 w-auto md:h-56 lg:h-64"
        style={{ opacity: 0.04, transform: 'rotate(-10deg)' }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Headline — larger and bolder */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 font-body font-extrabold text-lg leading-relaxed text-gray-800 md:text-xl lg:text-2xl"
        >
          Fácil y sencillo... ve a seguirnos en nuestras redes<br className="hidden sm:block" />
          e ingresa a nuestra lista VIP en el botón de abajo.
        </motion.p>

        {/* Social icons row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10 flex items-start justify-center gap-10 md:gap-14"
        >
          {socialLinks.map((social) => (
            <div key={social.name} className="flex flex-col items-center gap-3">
              {/* Yellow circle icon — clickable */}
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-20 w-20 items-center justify-center rounded-full transition-transform hover:scale-105 md:h-24 md:w-24"
                style={{ backgroundColor: '#F4BD12' }}
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  className={`h-16 w-16 object-contain md:h-20 md:w-20 ${social.name === 'FACEBOOK' ? 'translate-x-[3px]' : 'translate-x-[2px]'}`}
                />
              </a>
              <div className="flex flex-col items-center leading-tight">
                <span className="font-body font-semibold text-xs text-black md:text-sm">
                  {social.label}
                </span>
                <span className="font-body font-semibold text-xs tracking-wide text-black md:text-sm">
                  {social.name}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Contáctanos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="mb-8 text-base font-bold text-brand-salmon md:text-lg">
            Contáctanos
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-14">
            {/* WhatsApp button */}
            <a
              href="https://wa.me/qr/F6WBZMBAQOEWJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex items-center gap-5 rounded-full bg-black pl-16 pr-12 py-1.5 text-white transition-transform hover:scale-105 md:pl-20 md:pr-14"
            >
              <div className="absolute left-0 top-1/2 -translate-y-1/2 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full md:h-16 md:w-16" style={{ backgroundColor: '#F4BD12' }}>
                <svg className="h-8 w-8 md:h-9 md:w-9" fill="white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <span className="text-xl font-extrabold md:text-2xl" style={{ transform: 'scale(1.15) translateX(8px)', display: 'inline-block' }}>8566-5000</span>
            </a>

            {/* Email button */}
            <a
              href="mailto:info@elspotcr.com"
              className="relative flex items-center gap-5 rounded-full bg-black pl-16 pr-12 py-1.5 text-white transition-transform hover:scale-105 md:pl-20 md:pr-14"
            >
              <div className="absolute left-0 top-1/2 -translate-y-1/2 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full md:h-16 md:w-16" style={{ backgroundColor: '#F4BD12' }}>
                <svg className="h-8 w-8 md:h-9 md:w-9" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xl font-extrabold md:text-2xl translate-x-2">info@elspotcr.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SocialMedia
