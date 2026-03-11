import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/20 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-[#C9A84C]/60 overflow-hidden">
            <img src="/logo.svg" alt="CEDI TANDOR MAÑANITAS" className="w-full h-full object-cover" />
          </div>
          <span
            className="font-heading text-sm tracking-[0.15em] text-[#C9A84C] group-hover:text-[#E8D5A3] transition-colors uppercase leading-tight hidden sm:block"
          >
            CEDI TANDOR<br />
            <span className="text-[#F5F0E8] text-xs">MAÑANITAS</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-body text-xs tracking-[0.12em] uppercase text-[#B0A99F] hover:text-[#C9A84C] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 px-5 py-2 border border-[#C9A84C] text-[#C9A84C] text-xs tracking-[0.12em] uppercase font-body hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300"
        >
          Contáctanos
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-[#C9A84C] text-xl p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A0A0A]/98 border-t border-[#C9A84C]/20"
          >
            <ul className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-body text-sm tracking-[0.1em] uppercase text-[#B0A99F] hover:text-[#C9A84C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex px-6 py-3 border border-[#C9A84C] text-[#C9A84C] text-xs tracking-[0.12em] uppercase font-body hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300"
                >
                  Contáctanos por WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
