"use client"

import { motion } from "framer-motion"
import { Gauge, Fuel, Settings2, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Vehicle } from "@/data/inventory"
import { formatPrice, formatMileage, cn } from "@/lib/utils"

interface InventoryCardProps {
  vehicle: Vehicle
  delay?: number
}

export default function InventoryCard({ vehicle, delay = 0 }: InventoryCardProps) {
  const isPending = vehicle.status === "pending"

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="group border border-white/8 bg-brand-charcoal overflow-hidden hover:border-brand-blue/30 transition-all duration-300"
    >
      {/* Image */}
      <div className={cn("relative h-44 bg-gradient-to-br overflow-hidden", vehicle.imageGradient)}>
        {isPending && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
            <span className="text-white font-bold text-sm tracking-widest uppercase border border-white/30 px-4 py-2">
              Proceso de Venta
            </span>
          </div>
        )}
        <div className="absolute bottom-4 left-4">
          <p className="text-white/40 text-xs tracking-widest uppercase">{vehicle.year}</p>
          <p className="text-white font-black text-xl leading-tight">{vehicle.make}</p>
          <p className="text-brand-silver/80 text-sm">{vehicle.model}</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/50 to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
          {vehicle.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-black/60 text-brand-silver px-2 py-0.5 tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3 text-xs text-brand-gray">
          <span className="flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5" />
            {formatMileage(vehicle.mileage)} mi
          </span>
          <span className="flex items-center gap-1">
            <Settings2 className="w-3.5 h-3.5" />
            {vehicle.transmission}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="w-3.5 h-3.5" />
            {vehicle.fuel}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-white font-black text-xl">{formatPrice(vehicle.price)}</p>
          <span className="text-brand-gray/50 text-xs">{vehicle.color}</span>
        </div>

        <Button
          variant={isPending ? "outline" : "primary"}
          size="sm"
          className="w-full group/btn"
          disabled={isPending}
        >
          {isPending ? "No disponible" : "Ver detalles"}
          {!isPending && (
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          )}
        </Button>
      </div>
    </motion.div>
  )
}
