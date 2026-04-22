"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MessageCircle, Phone, Instagram, Send, MapPin, Clock } from "lucide-react"
import SectionHeader from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactMethods = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+1 (305) 555-0147",
    href: "https://wa.me/13055550147",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+1 (305) 555-0147",
    href: "tel:+13055550147",
    color: "text-brand-blue",
    bg: "bg-brand-blue/10 border-brand-blue/20",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@marcelypantin",
    href: "https://instagram.com/marcelypantin",
    color: "text-pink-400",
    bg: "bg-pink-500/10 border-pink-500/20",
  },
  {
    icon: MapPin,
    label: "Área de servicio",
    value: "Miami · Doral · Hialeah · Fort Lauderdale",
    href: "#",
    color: "text-brand-gray",
    bg: "bg-white/5 border-white/10",
  },
]

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hola! Me llamo ${form.name}.\n\nTelefono: ${form.phone}\n\n${form.message}`
    )
    window.open(`https://wa.me/13055550147?text=${msg}`, "_blank")
    setSent(true)
  }

  return (
    <section id="contacto" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <SectionHeader
              eyebrow="Estamos aquí"
              title="Hablemos sin rodeos."
              subtitle="Cuéntanos qué necesitas. Respondemos rápido y con honestidad — siempre."
            />

            <div className="mt-10 space-y-4">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`flex items-center gap-4 p-4 border ${method.bg} hover:opacity-80 transition-all duration-200 group`}
                >
                  <div className={`w-10 h-10 flex items-center justify-center border ${method.bg}`}>
                    <method.icon className={`w-5 h-5 ${method.color}`} />
                  </div>
                  <div>
                    <p className="text-brand-gray/60 text-xs tracking-wider uppercase">
                      {method.label}
                    </p>
                    <p className="text-brand-silver text-sm font-medium">{method.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex items-center gap-2 text-brand-gray/50"
            >
              <Clock className="w-4 h-4" />
              <span className="text-sm">Respondemos en menos de 24 horas, generalmente mucho antes.</span>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="p-8 border border-white/8 bg-brand-charcoal">
              <h3 className="text-white font-black text-xl mb-2">Envíanos un mensaje</h3>
              <p className="text-brand-gray/60 text-sm mb-7">
                Te redirigiremos a WhatsApp para continuar la conversación.
              </p>

              {sent ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-brand-blue" />
                  </div>
                  <p className="text-white font-bold text-lg mb-2">¡Mensaje enviado!</p>
                  <p className="text-brand-gray text-sm">
                    Te abrimos WhatsApp. Si no se abrió, contáctanos directamente.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-6"
                    onClick={() => setSent(false)}
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-brand-gray/60 text-xs tracking-wider uppercase mb-2 block">
                      Tu nombre *
                    </label>
                    <Input
                      placeholder="¿Cómo te llamas?"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-brand-gray/60 text-xs tracking-wider uppercase mb-2 block">
                      Teléfono *
                    </label>
                    <Input
                      placeholder="+1 (305) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-brand-gray/60 text-xs tracking-wider uppercase mb-2 block">
                      ¿Qué necesitas?
                    </label>
                    <Textarea
                      placeholder="Cuéntanos qué vehículo buscas, si necesitas financiamiento, o cualquier pregunta..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full group">
                    <MessageCircle className="w-4 h-4" />
                    Enviar por WhatsApp
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
