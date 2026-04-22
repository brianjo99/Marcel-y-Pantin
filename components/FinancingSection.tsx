"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, CreditCard, FileText, Phone, Banknote } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Contáctanos",
    text: "Cuéntanos qué auto te interesa y cuál es tu situación. Sin formularios complicados.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Evaluamos juntos",
    text: "Revisamos tu crédito de forma simple y encontramos las mejores opciones para ti.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Pre-aprobación",
    text: "Obtienes una pre-aprobación clara con términos reales antes de ver el auto.",
  },
  {
    number: "04",
    icon: Banknote,
    title: "Cerramos el trato",
    text: "Firmas sin sorpresas. El pago mensual que te mostramos es el que terminas pagando.",
  },
]

const qualifies = [
  "Crédito bueno, regular o en construcción",
  "Primera compra de auto",
  "ITIN number aceptado",
  "Trabajadores independientes / self-employed",
  "Residentes y ciudadanos",
  "Down payment flexible",
]

export default function FinancingSection() {
  const scrollToContact = () =>
    document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="financiamiento" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Blue accent */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-blue/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <SectionHeader
              eyebrow="Financiamiento"
              title="El proceso más simple del mercado."
              subtitle="No importa tu historial de crédito. Encontramos la solución que funciona para ti — sin rodeos y sin promesas vacías."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 p-6 border border-brand-blue/20 bg-brand-blue/5"
            >
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-brand-blue" />
                ¿Quién califica?
              </h3>
              <ul className="grid grid-cols-1 gap-2">
                {qualifies.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span className="text-brand-silver text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-6 flex flex-col sm:flex-row gap-3"
            >
              <Button size="lg" onClick={scrollToContact} className="group">
                Quiero Pre-aprobación
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact}>
                Hablar con el equipo
              </Button>
            </motion.div>
          </div>

          {/* Right: Steps */}
          <div className="space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 p-5 border border-white/8 bg-brand-charcoal hover:border-brand-blue/30 transition-all duration-300"
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-1">
                  <span className="text-brand-blue/40 font-black text-xs tracking-widest">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center">
                    <step.icon className="w-4.5 h-4.5 text-brand-blue" style={{ width: 18, height: 18 }} />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-brand-blue/15 mt-1" style={{ minHeight: 20 }} />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="text-white font-bold text-base mb-1">{step.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
