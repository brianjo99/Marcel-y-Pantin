"use client"

import SectionHeader from "@/components/SectionHeader"
import TestimonialCard from "@/components/TestimonialCard"
import { testimonials } from "@/data/testimonials"

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-brand-charcoal relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Lo que dicen"
          title="Nuestros clientes hablan por nosotros."
          subtitle="No necesitamos inventar reseñas. Estas son palabras reales de personas reales que confiaron en nosotros."
          centered
          className="mb-12"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
