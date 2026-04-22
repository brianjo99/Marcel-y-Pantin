"use client"

import { motion } from "framer-motion"
import { Instagram, MessageCircle, Phone } from "lucide-react"

const links = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Ofertas del Mes", href: "#ofertas" },
  { label: "Inventario", href: "#inventario" },
  { label: "Financiamiento", href: "#financiamiento" },
  { label: "Contacto", href: "#contacto" },
]

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-brand-black border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-white font-black text-2xl tracking-tight">
                M<span className="text-brand-blue">&</span>P
              </span>
              <p className="text-brand-gray/40 text-[10px] tracking-[0.3em] uppercase mt-0.5">
                Marcely & Pantin Automotive
              </p>
            </div>
            <p className="text-brand-gray/60 text-sm leading-relaxed max-w-xs">
              Un equipo de ventas automotriz construido sobre transparencia, honestidad y resultados reales.
            </p>
            <p className="text-brand-blue/80 font-black text-lg tracking-widest mt-4">
              ENFÓCATE.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/40 text-xs tracking-widest uppercase mb-4">Navegación</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-brand-gray/70 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/40 text-xs tracking-widest uppercase mb-4">Contacto</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/13055550147"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-brand-gray/70 hover:text-emerald-400 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="tel:+13055550147"
                className="flex items-center gap-3 text-brand-gray/70 hover:text-brand-blue transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +1 (305) 555-0147
              </a>
              <a
                href="https://instagram.com/marcelypantin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-brand-gray/70 hover:text-pink-400 transition-colors text-sm"
              >
                <Instagram className="w-4 h-4" />
                @marcelypantin
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-brand-gray/30 text-xs">
            © 2026 Marcely & Pantin Automotive. Todos los derechos reservados.
          </p>
          <p className="text-brand-gray/20 text-xs">
            Miami, Florida · Estados Unidos
          </p>
        </div>
      </div>
    </footer>
  )
}
