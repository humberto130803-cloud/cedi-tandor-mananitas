import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.4 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 shadow-xl shadow-black/30 group"
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp className="text-2xl" />
      <span className="font-body text-xs font-semibold tracking-wide hidden sm:block max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-300 whitespace-nowrap">
        ¡Escríbenos!
      </span>
    </motion.a>
  )
}
