"use client"

import { motion } from "framer-motion"
import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FinalCTASection() {
  const scrollToContact = () =>
    document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })
  const scrollToOffers = () =>
    document.querySelector("#ofertas")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section className="relative py-32 bg-hero-gradient overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-blue/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-brand-blue" />
          <span className="text-brand-blue text-xs font-semibold tracking-[0.3em] uppercase">
            El momento es ahora
          </span>
          <div className="w-8 h-px bg-brand-blue" />
        </motion.div>

        {/* Main message */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black leading-[0.9] text-white mb-6"
        >
          ¿Listo para
          <br />
          <span className="text-brand-blue">dar el paso?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-brand-gray text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          El auto que quieres existe. El financiamiento que necesitas existe. Solo falta
          el equipo correcto. Ese somos nosotros.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Button size="xl" onClick={scrollToContact} className="group">
            <MessageCircle className="w-5 h-5" />
            Hablar con Marcely & Pantin
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="xl" variant="outline" onClick={scrollToOffers}>
            Ver Ofertas del Mes
          </Button>
        </motion.div>

        {/* ENFOCATE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="border-t border-white/8 pt-10"
        >
          <p className="text-white/5 font-black text-[12vw] sm:text-8xl tracking-[0.3em] leading-none select-none">
            ENFÓCATE
          </p>
          <p className="text-brand-gray/40 text-sm tracking-[0.5em] uppercase mt-2">
            Marcely & Pantin Automotive
          </p>
        </motion.div>
      </div>
    </section>
  )
}
