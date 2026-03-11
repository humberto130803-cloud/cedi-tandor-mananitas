import { motion } from 'framer-motion'
import {
  FaStore, FaParking, FaUtensils, FaShoppingBag, FaUsers, FaStar,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaStore, FaParking, FaUtensils, FaShoppingBag, FaUsers, FaStar }

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#1A1A1A]">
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
              Lo Que Ofrecemos
            </span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] leading-tight">
            Nuestros <span className="text-[#C9A84C]">Servicios</span>
          </h2>
          <p className="font-body text-[#B0A99F] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            CEDI TANDOR MAÑANITAS ofrece una experiencia completa para visitantes,
            familias y comerciantes de la zona.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#0A0A0A] border border-[#C9A84C]/15 p-8 hover:border-[#C9A84C]/50 transition-all duration-400 cursor-default"
              >
                {/* Corner accent */}
                <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]/0 group-hover:border-[#C9A84C]/60 transition-all duration-400" />
                <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A84C]/0 group-hover:border-[#C9A84C]/60 transition-all duration-400" />

                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/30 mb-6 group-hover:bg-[#C9A84C]/10 group-hover:border-[#C9A84C]/60 transition-all duration-300">
                  {Icon && <Icon className="text-[#C9A84C] text-xl" />}
                </div>

                <h3 className="font-heading text-lg font-semibold text-[#F5F0E8] mb-3 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-body text-[#B0A99F] text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="font-body text-[#B0A99F] text-sm mb-6">
            ¿Deseas más información sobre nuestros locales y servicios?
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}?text=Hola,%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20CEDI%20TANDOR%20MA%C3%91ANITAS`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-body font-semibold text-xs tracking-[0.15em] uppercase hover:bg-[#E8D5A3] transition-all duration-300"
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
