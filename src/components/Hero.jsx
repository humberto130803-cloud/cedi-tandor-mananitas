import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/70 via-transparent to-[#0A0A0A]/40" />

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span className="h-px w-12 bg-[#C9A84C]" />
          <span className="font-body text-xs tracking-[0.3em] uppercase text-[#C9A84C]">
            Mañanitas · Provincia de Panamá
          </span>
          <span className="h-px w-12 bg-[#C9A84C]" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-4xl sm:text-6xl lg:text-8xl font-bold text-[#F5F0E8] leading-none tracking-tight mb-4"
        >
          CEDI TANDOR
          <br />
          <span className="text-[#C9A84C]">MAÑANITAS</span>
        </motion.h1>

        {/* Divider ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-3 my-6"
        >
          <span className="h-px w-16 bg-[#C9A84C]/60" />
          <span className="text-[#C9A84C] text-lg">◆</span>
          <span className="h-px w-16 bg-[#C9A84C]/60" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="font-body text-base sm:text-xl text-[#B0A99F] max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Tu centro comercial de confianza. Variedad, comunidad y comodidad<br className="hidden sm:block" />
          {' '}en el corazón de Mañanitas, Panamá.
        </motion.p>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-sm ${i < 4 ? 'text-[#C9A84C]' : 'text-[#C9A84C]/70'}`}>★</span>
            ))}
          </div>
          <span className="font-heading text-[#C9A84C] font-bold">{siteConfig.rating}</span>
          <span className="text-[#B0A99F] text-sm">/5 en Google</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-body font-semibold text-sm tracking-[0.1em] uppercase hover:bg-[#E8D5A3] transition-all duration-300 shadow-lg shadow-[#C9A84C]/20"
          >
            <FaWhatsapp className="text-lg" />
            Contáctanos ahora
          </a>
          <a
            href="#nosotros"
            className="flex items-center gap-3 px-8 py-4 border border-[#C9A84C]/50 text-[#F5F0E8] font-body text-sm tracking-[0.1em] uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
          >
            Conoce más
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C9A84C]/60"
      >
        <FaChevronDown className="text-2xl" />
      </motion.div>
    </section>
  )
}
