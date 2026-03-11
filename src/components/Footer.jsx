import { FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#C9A84C]/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#C9A84C]/50 overflow-hidden">
                <img src="/logo.svg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-heading text-[#C9A84C] text-sm tracking-widest uppercase leading-tight">
                  CEDI TANDOR
                </p>
                <p className="font-heading text-[#F5F0E8] text-xs tracking-widest uppercase">
                  MAÑANITAS
                </p>
              </div>
            </div>
            <p className="font-body text-[#B0A99F] text-sm leading-relaxed">
              Tu centro comercial de confianza en Mañanitas, Provincia de Panamá.
              Variedad, comunidad y comodidad bajo un mismo techo.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-[#C9A84C] text-xs tracking-[0.2em] uppercase mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-[#B0A99F] text-sm hover:text-[#C9A84C] transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="h-px w-3 bg-[#C9A84C]/40" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-[#C9A84C] text-xs tracking-[0.2em] uppercase mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#C9A84C] flex-shrink-0 mt-1 text-sm" />
                <span className="font-body text-[#B0A99F] text-sm leading-relaxed">
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#C9A84C] flex-shrink-0 text-sm" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-body text-[#B0A99F] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-[#C9A84C] flex-shrink-0 text-sm" />
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[#B0A99F] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#C9A84C]/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-[#B0A99F] text-xs">
            © {new Date().getFullYear()} CEDI TANDOR MAÑANITAS. Todos los derechos reservados.
          </p>
          <p className="font-body text-[#B0A99F] text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E8D5A3] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
