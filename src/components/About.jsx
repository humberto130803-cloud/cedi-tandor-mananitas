import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Centro comercial de la comunidad de Mañanitas',
  'Variedad de locales y servicios bajo un mismo techo',
  'Calificación de 4.8 estrellas en Google',
  'Ambiente acogedor y accesible para toda la familia',
  'Ubicación estratégica en Provincia de Panamá',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="CEDI TANDOR MAÑANITAS — Centro Comercial"
                className="w-full h-[500px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute inset-0 border border-[#C9A84C]/30" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C9A84C]/15 pointer-events-none" />
            </div>

            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-[#C9A84C] text-[#0A0A0A] p-6 shadow-2xl"
            >
              <div className="font-heading text-4xl font-bold text-center leading-none">
                {siteConfig.rating}
              </div>
              <div className="flex justify-center gap-0.5 my-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xs">★</span>
                ))}
              </div>
              <div className="font-body text-xs tracking-[0.1em] uppercase text-center">
                Google Rating
              </div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-[#C9A84C]" />
              <span className="font-body text-xs tracking-[0.25em] uppercase text-[#C9A84C]">
                Quiénes Somos
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] leading-tight mb-6">
              Tu Destino de<br />
              <span className="text-[#C9A84C]">Compras y Servicios</span>
            </h2>

            <p className="font-body text-[#B0A99F] text-base leading-relaxed mb-6">
              CEDI TANDOR MAÑANITAS es el centro comercial de referencia en la comunidad de
              Mañanitas, Provincia de Panamá. Nos enorgullecemos de ser un espacio donde las
              familias, los comerciantes locales y los visitantes encuentran todo lo que necesitan.
            </p>

            <p className="font-body text-[#B0A99F] text-base leading-relaxed mb-8">
              Nuestro centro reúne una variedad de locales comerciales que ofrecen productos y
              servicios de calidad, creando una experiencia de compra cómoda, accesible y auténticamente
              panameña. Con una calificación de {siteConfig.rating} estrellas en Google, somos el
              reflejo de la confianza de nuestra comunidad.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 font-body text-[#F5F0E8] text-sm"
                >
                  <FaCheckCircle className="text-[#C9A84C] flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <a
              href="#servicios"
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#C9A84C] text-[#C9A84C] font-body text-xs tracking-[0.15em] uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300"
            >
              Ver Nuestros Servicios
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
