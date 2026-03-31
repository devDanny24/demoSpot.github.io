import logoWhite from '../assets/logos/logo-white.png'
import whatsappIcon from '../assets/icons/whatsapp-filled.png'
import facebookIcon from '../assets/icons/facebook-filled.png'
import instagramIcon from '../assets/icons/instagram-filled.png'

const socialLinks = [
  { icon: whatsappIcon, alt: 'WhatsApp', url: 'https://wa.me/qr/F6WBZMBAQOEWJ1' },
  { icon: facebookIcon, alt: 'Facebook', url: 'https://www.facebook.com/share/1TahdivDyK/' },
  { icon: instagramIcon, alt: 'Instagram', url: 'https://www.instagram.com/el.spot.cr?igsh=MXBxeDY2dmwzY3JoeQ==' },
]

const Footer = () => {
  return (
    <footer className="bg-brand-yellow px-6 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Main row */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
          {/* Left: tagline + social icons */}
          <div className="text-center md:text-left">
            <p className="mb-4 text-xl font-extrabold italic text-white md:text-2xl">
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
                    className="h-7 w-7 brightness-0"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: logo */}
          <img
            src={logoWhite}
            alt="El Spot"
            className="h-24 w-auto md:h-28"
          />
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-3">
          <p className="text-xs italic text-white/40">
            {new Date().getFullYear()} &copy; Todos los derechos reservados - Agencia de marketing Culturamacr
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
