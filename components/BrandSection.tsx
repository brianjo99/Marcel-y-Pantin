"use client"

import { motion } from "framer-motion"
import { Target, Users, MessageSquare, TrendingUp } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"

const pillars = [
  {
    icon: Target,
    title: "Enfoque Total",
    text: "Nada de distracciones. Nos dedicamos a encontrar el vehículo correcto al precio correcto para cada cliente.",
  },
  {
    icon: MessageSquare,
    title: "Comunicación Directa",
    text: "Sin rodeos, sin tecnicismos innecesarios. Te hablamos claro desde el primer mensaje hasta el momento de firmar.",
  },
  {
    icon: Users,
    title: "Relación Real",
    text: "No somos una empresa fría. Somos Marcel y Pantin: dos personas reales construyendo algo con propósito.",
  },
  {
    icon: TrendingUp,
    title: "Resultados Reales",
    text: "Nuestros clientes vuelven y refieren a sus familiares. Eso no se compra: se gana con trabajo y transparencia.",
  },
]

export default function BrandSection() {
  return (
    <section id="nosotros" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <SectionHeader
              eyebrow="Quiénes somos"
              title="No somos un concesionario típico."
              subtitle="Somos Marcely & Pantin: un equipo construido sobre transparencia, disciplina y resultados reales. Cada auto que vendemos, lo vendemos con integridad."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 space-y-4 text-brand-gray leading-relaxed"
            >
              <p>
                Empezamos este negocio con una convicción simple: el proceso de comprar un auto
                no tiene que ser estresante ni confuso. Tiene que ser claro.
              </p>
              <p>
                Cuando un cliente llega a nosotros, no lo tratamos como una transacción. Lo
                escuchamos, entendemos lo que necesita, y le presentamos opciones reales — sin
                inflación de precios, sin promesas vacías.
              </p>
              <p className="text-brand-silver font-medium">
                Si lo publicamos, es real. Si lo decimos, lo cumplimos.
              </p>
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 pt-8 border-t border-white/8"
            >
              <p className="text-brand-blue text-xs tracking-[0.4em] uppercase mb-3">
                La firma del equipo
              </p>
              <p className="text-4xl font-black text-white tracking-tight">
                ENFÓCATE.
              </p>
              <p className="text-brand-gray/60 text-sm mt-1">
                Nuestra filosofía, en una palabra.
              </p>
            </motion.div>
          </div>

          {/* Right: Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                className="p-6 border border-white/8 bg-brand-charcoal hover:border-brand-blue/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center mb-4 group-hover:bg-brand-blue/15 transition-colors">
                  <pillar.icon className="w-5 h-5 text-brand-blue" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{pillar.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{pillar.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
