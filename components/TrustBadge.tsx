"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface TrustBadgeProps {
  icon: LucideIcon
  label: string
  value: string
  delay?: number
  className?: string
}

export default function TrustBadge({
  icon: Icon,
  label,
  value,
  delay = 0,
  className,
}: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn(
        "flex flex-col items-center gap-2 p-6 border border-white/8 bg-white/3 hover:border-brand-blue/40 hover:bg-brand-blue/5 transition-all duration-300",
        className
      )}
    >
      <div className="w-10 h-10 rounded-none bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center">
        <Icon className="w-5 h-5 text-brand-blue" />
      </div>
      <span className="text-2xl font-black text-white">{value}</span>
      <span className="text-xs text-brand-gray tracking-wider uppercase text-center">
        {label}
      </span>
    </motion.div>
  )
}
