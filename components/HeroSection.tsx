"use client"

import { motion } from "framer-motion"
import { ArrowRight, ChevronDown, Shield, Zap, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const scrollTo = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-hero-gradient">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Blue glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-brand-blue/5 rounded-full blur-[80px] pointer-events-none" />

      {/* ENFOCATE watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-black text-white/[0.015] tracking-widest leading-none">
          ENFÓCATE
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-brand-blue" />
            <span className="text-brand-blue text-xs font-semibold tracking-[0.3em] uppercase">
              Marcely & Pantin · Automotive
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight text-white mb-6"
          >
            Tu Próximo Auto.
            <br />
            <span className="text-brand-blue">Tu Mejor</span>
            <br />
            Decisión.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-brand-gray text-lg md:text-xl leading-relaxed max-w-xl mb-10"
          >
            Lo que decimos es real. Nuestras ofertas son reales. Nuestro proceso es transparente.
            Trabajamos contigo, no contra ti.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 mb-14"
          >
            <Button
              size="xl"
              onClick={() => scrollTo("#ofertas")}
              className="group"
            >
              Ver Ofertas del Mes
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              onClick={() => scrollTo("#financiamiento")}
            >
              Quiero Financiamiento
            </Button>
            <Button
              size="xl"
              variant="ghost"
              onClick={() => scrollTo("#contacto")}
            >
              Hablar con el equipo
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { icon: Shield, text: "Transparencia total" },
              { icon: Star, text: "Clientes satisfechos" },
              { icon: Zap, text: "Proceso rápido" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-brand-blue" />
                <span className="text-brand-silver/70 text-sm">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Divider line */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent" />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo("#nosotros")}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-gray/40 hover:text-brand-blue transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  )
}
