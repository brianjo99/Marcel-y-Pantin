"use client"

import { motion } from "framer-motion"
import { CheckCircle2, XCircle } from "lucide-react"
import TrustBadge from "@/components/TrustBadge"
import { Users, Award, Clock, ThumbsUp } from "lucide-react"

const weAre = [
  "Precios publicados son los precios reales",
  "Historial del vehículo disponible siempre",
  "Comunicación honesta en cada paso",
  "Sin cargos escondidos ni sorpresas",
  "Respuesta rápida y directa",
  "Proceso claro de principio a fin",
]

const weAreNot = [
  "No inflamos precios artificialmente",
  "No prometemos lo que no podemos cumplir",
  "No presionamos para cerrar ventas",
  "No usamos tácticas de ventas manipuladoras",
  "No escondemos el estado real del auto",
  "No generamos urgencia falsa",
]

const stats = [
  { icon: Users, value: "500+", label: "Clientes satisfechos" },
  { icon: Award, value: "100%", label: "Transparencia garantizada" },
  { icon: Clock, value: "24h", label: "Tiempo de respuesta" },
  { icon: ThumbsUp, value: "5★", label: "Calificación promedio" },
]

export default function TransparencySection() {
  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-blue text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Nuestra diferencia
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Lo que decimos
            <br />
            <span className="text-brand-blue">es real.</span>
          </h2>
          <p className="text-brand-gray text-lg max-w-xl mx-auto">
            Este negocio se construyó sobre una base: si no podemos ser honestos, no merecemos
            tu negocio. Así de simple.
          </p>
        </motion.div>

        {/* We are / We are not */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {/* We are */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 border border-brand-blue/20 bg-brand-blue/5"
          >
            <h3 className="text-white font-black text-xl mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-brand-blue" />
              Lo que SOMOS
            </h3>
            <ul className="space-y-3">
              {weAre.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span className="text-brand-silver text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* We are not */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 border border-white/8 bg-brand-charcoal"
          >
            <h3 className="text-white font-black text-xl mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-brand-gray/30" />
              Lo que NO somos
            </h3>
            <ul className="space-y-3">
              {weAreNot.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-brand-gray/40 flex-shrink-0 mt-0.5" />
                  <span className="text-brand-gray text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <TrustBadge
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* ENFOCATE banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center py-10 border-t border-b border-white/8"
        >
          <p className="text-brand-gray/40 text-sm tracking-[0.5em] uppercase mb-2">
            Nuestra filosofía
          </p>
          <p className="text-6xl md:text-8xl font-black text-white/10 tracking-widest select-none">
            ENFÓCATE
          </p>
          <p className="text-brand-silver mt-3 text-lg font-light max-w-lg mx-auto">
            Enfócate en lo que importa: el auto correcto, al precio correcto, con las personas correctas.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
