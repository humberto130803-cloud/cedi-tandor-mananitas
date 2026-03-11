import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      id="contacto"
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.images.cta}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/80 to-[#0A0A0A]/90" />

      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent opacity-50" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-base">◆</span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F0E8] leading-tight mb-4">
            ¡Visítanos en<br />
            <span className="text-[#C9A84C]">CEDI TANDOR MAÑANITAS!</span>
          </h2>

          <p className="font-body text-[#B0A99F] text-base leading-relaxed max-w-xl mx-auto mb-10">
            Ven a descubrir todo lo que tenemos para ti y tu familia. Estamos en el
            corazón de Mañanitas, Panamá, listos para atenderte.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}?text=Hola%2C%20me%20gustar%C3%ADa%20visitar%20CEDI%20TANDOR%20MA%C3%91ANITAS`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-body font-bold text-sm tracking-[0.1em] uppercase hover:bg-[#E8D5A3] transition-all duration-300 shadow-lg shadow-[#C9A84C]/20 min-w-[220px] justify-center"
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 px-8 py-4 border border-[#C9A84C]/60 text-[#F5F0E8] font-body text-sm tracking-[0.1em] uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300 min-w-[220px] justify-center"
            >
              <FaPhone className="text-base" />
              {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
