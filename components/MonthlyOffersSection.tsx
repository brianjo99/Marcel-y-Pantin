"use client"

import { motion } from "framer-motion"
import { Calendar, RefreshCw, ArrowRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import OfferCard from "@/components/OfferCard"
import { Button } from "@/components/ui/button"
import { monthlyOffers } from "@/data/offers"

export default function MonthlyOffersSection() {
  return (
    <section id="ofertas" className="py-24 bg-brand-charcoal relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Actualizado mensualmente"
            title={`Ofertas de Abril`}
            subtitle="Precios reales. Autos disponibles. Sin letra pequeña."
          />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 flex-shrink-0"
          >
            <div className="flex items-center gap-2 px-4 py-2 border border-white/10 bg-white/3">
              <Calendar className="w-4 h-4 text-brand-blue" />
              <span className="text-brand-silver text-sm">Abril 2026</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 border border-brand-blue/30 bg-brand-blue/5">
              <RefreshCw className="w-3.5 h-3.5 text-brand-blue" />
              <span className="text-brand-blue text-xs tracking-wider uppercase">En vivo</span>
            </div>
          </motion.div>
        </div>

        {/* Notice banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 px-5 py-3 bg-brand-blue/8 border-l-2 border-brand-blue flex items-center gap-3"
        >
          <span className="text-brand-blue text-sm font-semibold">AVISO:</span>
          <p className="text-brand-gray text-sm">
            Estas ofertas son reales y tienen disponibilidad limitada. Contáctanos antes de que se agoten. Precios válidos hasta el 30 de Abril.
          </p>
        </motion.div>

        {/* Offer Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {monthlyOffers.map((offer, i) => (
            <OfferCard key={offer.id} offer={offer} delay={i * 0.1} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-brand-gray/60 text-sm mb-4">
            ¿No encontraste lo que buscas? Tenemos más inventario disponible.
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() =>
              document.querySelector("#inventario")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group"
          >
            Ver todo el inventario
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
