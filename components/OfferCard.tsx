"use client"

import { motion } from "framer-motion"
import { Clock, CheckCircle2, Flame, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Offer } from "@/data/offers"
import { formatPrice } from "@/lib/utils"
import { cn } from "@/lib/utils"

interface OfferCardProps {
  offer: Offer
  delay?: number
}

export default function OfferCard({ offer, delay = 0 }: OfferCardProps) {
  const savings = offer.originalPrice - offer.salePrice

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col border border-white/8 bg-brand-charcoal overflow-hidden transition-all duration-300 hover:border-brand-blue/40 hover:shadow-xl hover:shadow-brand-blue/10"
    >
      {/* Image placeholder */}
      <div className={cn("relative h-52 bg-gradient-to-br overflow-hidden", offer.imageGradient)}>
        <div className="absolute inset-0 flex items-end p-5">
          <div>
            <p className="text-white/40 text-xs tracking-widest uppercase mb-1">
              {offer.year}
            </p>
            <p className="text-white font-black text-2xl leading-none">
              {offer.make}
            </p>
            <p className="text-brand-silver font-light text-lg">
              {offer.model} {offer.trim}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge variant={offer.badgeColor}>{offer.badge}</Badge>
          {offer.isHot && (
            <Badge variant="red" className="gap-1">
              <Flame className="w-3 h-3" />
              Hot
            </Badge>
          )}
        </div>

        {/* Savings */}
        <div className="absolute top-4 right-4 bg-brand-blue px-3 py-1.5 text-right">
          <p className="text-white/60 text-[10px] tracking-wider uppercase">Ahorro</p>
          <p className="text-white font-black text-sm">{formatPrice(savings)}</p>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <p className="text-brand-gray text-sm leading-relaxed">{offer.description}</p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-1.5">
          {offer.features.map((feature) => (
            <div key={feature} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
              <span className="text-brand-silver text-xs">{feature}</span>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="flex items-end justify-between pt-3 border-t border-white/8">
          <div>
            <p className="text-brand-gray/50 text-xs line-through">
              {formatPrice(offer.originalPrice)}
            </p>
            <p className="text-white font-black text-2xl">{formatPrice(offer.salePrice)}</p>
          </div>
          <div className="flex items-center gap-1 text-brand-gray/60">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] tracking-wide">{offer.expiresAt}</span>
          </div>
        </div>

        <Button size="md" className="w-full group/btn">
          Me interesa este vehículo
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </motion.div>
  )
}
