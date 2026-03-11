import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-10 bg-[#C9A84C]" />
            <span className="font-body text-xs tracking-[0.25em] uppercase text-[#C9A84C]">
              Dónde Encontrarnos
            </span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] leading-tight">
            Ubicación y <span className="text-[#C9A84C]">Contacto</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0 mt-1">
                  <FaMapMarkerAlt className="text-[#C9A84C] text-sm" />
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-[0.15em] uppercase mb-1">
                    Dirección
                  </p>
                  <p className="font-body text-[#F5F0E8] text-sm leading-relaxed">
                    {siteConfig.address}
                    <br />
                    <span className="text-[#B0A99F] text-xs">Plus Code: {siteConfig.plusCode}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0 mt-1">
                  <FaPhone className="text-[#C9A84C] text-sm" />
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-[0.15em] uppercase mb-1">
                    Teléfono
                  </p>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-body text-[#F5F0E8] text-sm hover:text-[#C9A84C] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-[#C9A84C]/40 flex-shrink-0 mt-1">
                  <FaWhatsapp className="text-[#C9A84C] text-sm" />
                </div>
                <div>
                  <p className="font-heading text-[#C9A84C] text-xs tracking-[0.15em] uppercase mb-1">
                    WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[#F5F0E8] text-sm hover:text-[#C9A84C] transition-colors"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours Table */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <FaClock className="text-[#C9A84C]" />
                <h3 className="font-heading text-[#F5F0E8] text-lg tracking-wide">
                  Horario de Atención
                </h3>
              </div>
              <div className="border border-[#C9A84C]/20 overflow-hidden">
                {siteConfig.hours.map((item, i) => (
                  <div
                    key={i}
                    className={`flex justify-between items-center px-5 py-3 border-b border-[#C9A84C]/10 last:border-b-0 ${
                      item.day === 'Miércoles' ? 'bg-[#C9A84C]/10' : 'bg-[#1A1A1A]'
                    }`}
                  >
                    <span className={`font-body text-sm ${item.day === 'Miércoles' ? 'text-[#C9A84C] font-semibold' : 'text-[#B0A99F]'}`}>
                      {item.day}
                    </span>
                    <span className={`font-body text-sm ${item.day === 'Miércoles' ? 'text-[#F5F0E8]' : 'text-[#B0A99F]'}`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-body text-[#B0A99F] text-xs mt-3 italic">
                * Para confirmar horarios de los demás días, contáctenos directamente.
              </p>
            </div>
          </motion.div>

          {/* Map column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative border border-[#C9A84C]/25 overflow-hidden">
              <iframe
                title="CEDI TANDOR MAÑANITAS en Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15752.0!2d-79.39!3d9.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fab4d2b0000:0x0!2zTWHDsWFuaXRhcywgUGFuYW1h!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
                width="100%"
                height="420"
                style={{ border: 0, filter: 'invert(10%) saturate(80%) brightness(80%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 pointer-events-none border border-[#C9A84C]/20" />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20CEDI%20TANDOR%20MA%C3%91ANITAS`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#C9A84C] text-[#0A0A0A] font-body font-semibold text-xs tracking-[0.12em] uppercase hover:bg-[#E8D5A3] transition-all duration-300"
              >
                <FaWhatsapp className="text-base" />
                WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=3JR2+VPF,+Panama"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-[#C9A84C]/40 text-[#C9A84C] font-body text-xs tracking-[0.12em] uppercase hover:border-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all duration-300"
              >
                <FaMapMarkerAlt className="text-base" />
                Cómo Llegar
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
