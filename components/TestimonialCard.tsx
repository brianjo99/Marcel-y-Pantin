"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Testimonial } from "@/data/testimonials"

interface TestimonialCardProps {
  testimonial: Testimonial
  delay?: number
}

export default function TestimonialCard({ testimonial, delay = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="flex flex-col gap-4 p-6 border border-white/8 bg-brand-charcoal hover:border-brand-blue/30 transition-all duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-brand-blue text-brand-blue" />
        ))}
      </div>

      {/* Quote */}
      <div className="relative">
        <Quote className="w-5 h-5 text-brand-blue/30 mb-2" />
        <p className="text-brand-silver text-sm leading-relaxed italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>
      </div>

      {/* Vehicle */}
      <p className="text-brand-blue/70 text-xs tracking-wider uppercase">
        {testimonial.vehicle}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/8">
        <div className="w-9 h-9 bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center flex-shrink-0">
          <span className="text-brand-blue text-xs font-bold">{testimonial.initials}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-brand-gray/60 text-xs">{testimonial.location} · {testimonial.date}</p>
        </div>
      </div>
    </motion.div>
  )
}
