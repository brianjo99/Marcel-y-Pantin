"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import InventoryCard from "@/components/InventoryCard"
import { Button } from "@/components/ui/button"
import { featuredInventory } from "@/data/inventory"

export default function InventorySection() {
  return (
    <section id="inventario" className="py-24 bg-brand-charcoal relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Disponible ahora"
            title="Inventario Featured"
            subtitle="Vehículos seleccionados a mano. Cada uno con historial verificado y precio transparente."
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <Button variant="outline" size="md" className="group">
              Ver inventario completo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredInventory.map((vehicle, i) => (
            <InventoryCard key={vehicle.id} vehicle={vehicle} delay={i * 0.07} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-brand-gray/50 text-sm mt-8"
        >
          ¿Buscas algo específico? Contáctanos y encontramos el vehículo que necesitas.
        </motion.p>
      </div>
    </section>
  )
}
