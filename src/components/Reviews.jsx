import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('${siteConfig.images.parallax2}')` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
              Lo Que Dicen de Nosotros
            </span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] leading-tight">
            Opiniones de <span className="text-[#C9A84C]">Nuestros Clientes</span>
          </h2>
          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-xl ${i < 4 ? 'text-[#C9A84C]' : 'text-[#C9A84C]/60'}`}>★</span>
              ))}
            </div>
            <span className="font-heading text-[#C9A84C] text-2xl font-bold">{siteConfig.rating}</span>
            <span className="font-body text-[#B0A99F] text-sm">calificación en Google</span>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#0A0A0A]/80 border border-[#C9A84C]/20 p-8 backdrop-blur-sm"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-6 font-heading text-7xl leading-none text-[#C9A84C]/15 select-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <span
                    key={j}
                    className={`text-sm ${j < review.stars ? 'text-[#C9A84C]' : 'text-[#C9A84C]/30'}`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-[#F5F0E8] text-sm leading-relaxed italic mb-6">
                "{review.text}"
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-[#C9A84C]/30 to-transparent mb-4" />

              {/* Author */}
              <div>
                <p className="font-heading text-[#C9A84C] text-sm font-semibold">
                  {review.name}
                </p>
                <p className="font-body text-[#B0A99F] text-xs mt-1">
                  {review.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
