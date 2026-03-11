import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="border border-[#C9A84C]/20 hover:border-[#C9A84C]/40 transition-colors duration-300">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
      >
        <span className="font-body text-[#F5F0E8] text-sm leading-relaxed pr-4 group-hover:text-[#C9A84C] transition-colors duration-300">
          {item.q}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 flex items-center justify-center border transition-all duration-300 ${
          isOpen
            ? 'border-[#C9A84C] bg-[#C9A84C] text-[#0A0A0A]'
            : 'border-[#C9A84C]/40 text-[#C9A84C]'
        }`}>
          {isOpen ? <FaMinus className="text-xs" /> : <FaPlus className="text-xs" />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0">
              <div className="h-px bg-gradient-to-r from-[#C9A84C]/30 to-transparent mb-4" />
              <p className="font-body text-[#B0A99F] text-sm leading-relaxed">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-24 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6">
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
              Preguntas Frecuentes
            </span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F0E8] leading-tight">
            ¿Tienes <span className="text-[#C9A84C]">Preguntas?</span>
          </h2>
          <p className="font-body text-[#B0A99F] text-sm mt-4 max-w-xl mx-auto">
            Aquí respondemos las preguntas más comunes sobre CEDI TANDOR MAÑANITAS.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {siteConfig.faqs.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-[#B0A99F] text-sm mb-5">
            ¿No encontraste la respuesta? Escríbenos directamente
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}?text=Hola%2C%20tengo%20una%20pregunta%20sobre%20CEDI%20TANDOR%20MA%C3%91ANITAS`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#C9A84C] text-[#C9A84C] font-body text-xs tracking-[0.15em] uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300"
          >
            Hacer una Pregunta
          </a>
        </motion.div>
      </div>
    </section>
  )
}
