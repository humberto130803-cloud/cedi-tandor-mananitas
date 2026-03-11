import { motion } from 'framer-motion'
import { FaStar, FaUsers, FaStore, FaMapMarkerAlt } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '4.8★', label: 'Calificación Google' },
  { icon: FaStore, value: 'Múltiples', label: 'Locales Comerciales' },
  { icon: FaUsers, value: 'Comunidad', label: 'Mañanitas, Panamá' },
  { icon: FaMapMarkerAlt, value: 'Fácil', label: 'Acceso y Ubicación' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#1A1A1A] border-y border-[#C9A84C]/20 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C9A84C]/20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-6 py-2 gap-2"
            >
              <stat.icon className="text-[#C9A84C] text-2xl mb-1" />
              <span className="font-heading text-[#C9A84C] text-xl font-bold tracking-wide">
                {stat.value}
              </span>
              <span className="font-body text-[#B0A99F] text-xs tracking-[0.1em] uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
