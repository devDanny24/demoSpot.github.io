import { motion } from 'framer-motion'
import logoWhite from '../assets/logos/logo-white.png'
import steakFork from '../assets/images/steak-fork.png'
import friedChicken from '../assets/images/fried-chicken.png'
import chicharronGuac from '../assets/images/chicharron-guac.png'
import splatwhite2 from '../assets/images/splat-white-2.png'

const Hero = () => {
  return (
    <section className="relative w-full bg-black overflow-hidden h-[300px] md:h-[450px] lg:h-[520px] xl:h-[550px]">

      {/* ====================================================
          WHITE-BORDERED YELLOW BOX
          - Does NOT go full height — 8px gap top and bottom
          - White border on all sides creates the "frame" look
          - Starts at 62% from left, goes to right edge
      ===================================================== */}
      <div
        className="hidden md:block absolute z-0"
        style={{
          left: '66%',
          right: '0',
          top: '0px',
          bottom: '0px',
          border: '18px solid white',
          borderBottom: '20px',
          backgroundColor: '#F4BD12',
        }}
      />

      {/* ====================================================
          STEAK FORK
          - Positioned at LEFT edge of yellow box (near white border)
          - Very tall: bleeds above top edge AND below bottom edge
          - Left side of steak sits slightly in the black zone
          - 4 slices clearly visible
          - z-20: above yellow bg, below chicken
      ===================================================== */}
      <motion.img
        src={steakFork}
        alt="Steak en tenedor"
        className="hidden md:block absolute z-20 drop-shadow-2xl left-[48%] xl:left-[51%] top-[7%] w-[37%] xl:w-[30%] h-[120%] object-contain object-top"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.45 },
          y: { duration: 3, delay: 1.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* ====================================================
          FRIED CHICKEN
          - Center-top of yellow box, SEPARATE from steak (more to the right)
          - Wrapper clips the image: only bottom 55% visible, top bleeds off banner
          - scaleX(-1): flips so gloved hand fingers point LEFT
          - z-30: frontmost element
      ===================================================== */}
      <div
        className="hidden md:block absolute z-20 drop-shadow-2xl top-[-10%] left-[52%] xl:left-[57%] w-[35%] xl:w-[35%] h-[74%] -scale-x-100"
      >
        <motion.img
          src={friedChicken}
          alt="Pollo frito"
          className="w-full drop-shadow-2xl"
          style={{
            objectFit: 'cover',
            objectPosition: 'bottom center',
            height: '96%',
          }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.3 },
            y: { duration: 3.5, delay: 1, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </div>

      {/* ====================================================
          CHICHARRÓN CON GUAC
          - Right side of yellow box
          - Diagonal curve from upper-right down to lower-center
          - z-18: behind steak and chicken, in front of yellow bg
          - Partially crops off right edge of banner
      ===================================================== */}
      <motion.img
        src={chicharronGuac}
        alt="Chicharrón con guacamole"
        className="hidden md:block absolute z-[18] drop-shadow-2xl top-[17%] left-[69%] xl:left-[72%] w-[33%] xl:w-[28%] h-[110%] object-contain object-right-top -rotate-[5deg]"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.6 },
          y: { duration: 4, delay: 1.5, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* ====================================================
          GHOST WATERMARK
          - Black zone only (left side)
          - Very low opacity — barely visible
      ===================================================== */}
      <img
        src={splatwhite2}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute hidden md:block left-[40%] xl:left-[45%] bottom-[-10%] w-[24%] xl:w-[20%] max-w-[260px] opacity-[0.11]"
      />

      {/* ====================================================
          LEFT COLUMN: LOGO + HEADLINE + CTA
          - Width matches yellow box start (62%)
          - Logo pinned top-left
          - Headline + CTA vertically centered as a group
      ===================================================== */}
      {/* Fried chicken — mobile only, right side of black area */}
      <motion.img
        src={friedChicken}
        alt=""
        aria-hidden="true"
        className="absolute -right-[20%] top-[0%] z-[5] h-[140%] w-[75%] object-contain object-right-top md:hidden"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="relative z-10 flex flex-col h-full"
        style={{ width: '76%' }}
      >
        {/* Logo — top-left corner */}
        <motion.img
          src={logoWhite}
          alt="El Spot"
          className="absolute h-11 w-auto md:h-10 lg:h-24"
          style={{ top: '10%', left: '8%' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Headline + CTA — vertically centered */}
        <div
          className="flex flex-col justify-center flex-1"
          style={{ paddingLeft: '8%', paddingRight: '4%', paddingTop: '10%' }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-body font-black leading-[1.05] tracking-tight text-white uppercase text-[1.6rem] sm:text-[2rem] md:text-[2.6rem] lg:text-[3.5rem] xl:text-[4rem]"
          >
            Sé de los<br />
            primeros<br />
            y come ¡gratis!
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-4 md:mt-5 lg:mt-6"
          >
            <span className="inline-block bg-white px-5 py-2 font-body font-black text-base tracking-[0.15em] text-black md:text-lg lg:text-xl">
              SÍ, ES REAL.
            </span>
          </motion.div>
        </div>
      </div>

      {/* ====== MOBILE FALLBACK ====== */}
      <div className="relative md:hidden h-[250px] bg-[#F5A800] overflow-hidden">
        <img
          src={steakFork}
          alt="Steak"
          className="absolute top-[-5%] left-[0%] w-[50%] h-[120%] object-contain drop-shadow-xl"
        />
        <div
          className="absolute -top-[15%] right-[0%] w-[45%] h-[50%] overflow-hidden"
          style={{ transform: 'scaleX(-1)' }}
        >
          <img
            src={friedChicken}
            alt="Pollo frito"
            className="w-full"
            style={{ objectFit: 'cover', objectPosition: 'top center', height: '220%' }}
          />
        </div>
        <img
          src={chicharronGuac}
          alt="Chicharrón"
          className="absolute bottom-[-10%] right-[-5%] w-[60%] object-contain drop-shadow-xl"
        />
      </div>

    </section>
  )
}

export default Hero
