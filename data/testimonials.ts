export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  vehicle: string
  date: string
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Carlos M.",
    location: "Miami, FL",
    rating: 5,
    text: "Marcel y Pantin son diferentes de verdad. Sin presión, sin mentiras. Me mostraron exactamente lo que había disponible y el precio fue el mismo desde el principio hasta el final. Eso no es normal en este negocio.",
    vehicle: "Toyota Camry 2022",
    date: "Marzo 2026",
    initials: "CM",
  },
  {
    id: "2",
    name: "Daniela R.",
    location: "Orlando, FL",
    rating: 5,
    text: "Compré mi primer carro con Pantin y fue la mejor decisión. Me explicaron todo, nunca me apuraron, y me consiguieron el financiamiento que yo necesitaba. Ahora mi hermana también está comprando con ellos.",
    vehicle: "Honda CR-V 2021",
    date: "Febrero 2026",
    initials: "DR",
  },
  {
    id: "3",
    name: "Roberto J.",
    location: "Tampa, FL",
    rating: 5,
    text: "Honestidad total. Vi la oferta en Instagram, la llamé y era exactamente lo que publicaron. El proceso fue rápido, limpio y transparente. Marcely me respondió todas las preguntas sin rodeos.",
    vehicle: "Kia Telluride 2023",
    date: "Enero 2026",
    initials: "RJ",
  },
  {
    id: "4",
    name: "María L.",
    location: "Fort Lauderdale, FL",
    rating: 5,
    text: "Lo que más me gustó fue la comunicación. Siempre disponibles, siempre directos. Ninguna sorpresa al momento de firmar. Así debe ser siempre la compra de un auto.",
    vehicle: "Ford F-150 2022",
    date: "Abril 2026",
    initials: "ML",
  },
  {
    id: "5",
    name: "Andrés V.",
    location: "Doral, FL",
    rating: 5,
    text: "Vine recomendado por un amigo y salí con el auto ese mismo día. El trato es diferente: te escuchan, te asesoran, y te dan lo que necesitas. ENFÓCATE en buscarlos a ellos primero.",
    vehicle: "BMW 3 Series 2020",
    date: "Marzo 2026",
    initials: "AV",
  },
  {
    id: "6",
    name: "Patricia O.",
    location: "Hialeah, FL",
    rating: 5,
    text: "Yo tenía crédito complicado y pensé que no calificaba. Marcel me llamó, revisó las opciones y encontró la solución. Hoy manejo mi Hyundai Tucson y no lo puedo creer.",
    vehicle: "Hyundai Tucson 2021",
    date: "Febrero 2026",
    initials: "PO",
  },
]
