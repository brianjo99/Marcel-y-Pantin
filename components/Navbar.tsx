"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Ofertas del Mes", href: "#ofertas" },
  { label: "Inventario", href: "#inventario" },
  { label: "Financiamiento", href: "#financiamiento" },
  { label: "Contacto", href: "#contacto" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-white/8 py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col leading-none"
          >
            <span className="text-white font-black text-xl tracking-tight">
              M<span className="text-brand-blue">&</span>P
            </span>
            <span className="text-brand-gray/60 text-[9px] tracking-[0.3em] uppercase">
              Marcely & Pantin
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="text-brand-gray hover:text-white text-sm tracking-wide transition-colors duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="hidden sm:flex"
              onClick={() => handleNavClick("#contacto")}
            >
              Contáctanos
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-brand-gray hover:text-white transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-brand-black flex flex-col pt-24 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center justify-between w-full py-4 border-b border-white/8 text-brand-silver hover:text-white text-lg font-semibold tracking-wide transition-colors"
                  >
                    {link.label}
                    <ChevronRight className="w-4 h-4 text-brand-blue" />
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                size="lg"
                className="w-full"
                onClick={() => handleNavClick("#contacto")}
              >
                Contáctanos Ahora
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
