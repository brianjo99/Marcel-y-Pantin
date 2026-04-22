export interface Offer {
  id: string
  title: string
  make: string
  model: string
  year: number
  trim: string
  description: string
  originalPrice: number
  salePrice: number
  badge: string
  badgeColor: "blue" | "red" | "gold"
  features: string[]
  expiresAt: string
  imageGradient: string
  isHot: boolean
}

export const monthlyOffers: Offer[] = [
  {
    id: "1",
    title: "Toyota Camry SE",
    make: "Toyota",
    model: "Camry",
    year: 2022,
    trim: "SE",
    description:
      "Sedán ejecutivo en condiciones impecables. Bajo millaje, historial limpio. El auto perfecto para el que sabe lo que quiere.",
    originalPrice: 28000,
    salePrice: 23900,
    badge: "Oferta del Mes",
    badgeColor: "blue",
    features: ["28,000 millas", "Automático", "Gasolina", "Blanco Perlado"],
    expiresAt: "30 de Abril, 2026",
    imageGradient: "from-slate-800 via-blue-950 to-slate-900",
    isHot: true,
  },
  {
    id: "2",
    title: "Honda CR-V EX",
    make: "Honda",
    model: "CR-V",
    year: 2021,
    trim: "EX",
    description:
      "SUV familiar confiable y eficiente. Perfecta para el día a día. Precio de mercado imbatible, condición garantizada.",
    originalPrice: 32000,
    salePrice: 27500,
    badge: "Precio Especial",
    badgeColor: "gold",
    features: ["35,000 millas", "AWD", "Gasolina", "Gris Moderno"],
    expiresAt: "30 de Abril, 2026",
    imageGradient: "from-zinc-800 via-zinc-900 to-gray-900",
    isHot: false,
  },
  {
    id: "3",
    title: "Kia Telluride SX",
    make: "Kia",
    model: "Telluride",
    year: 2023,
    trim: "SX",
    description:
      "SUV premium de 3 filas. Tecnología de punta, lujo, espacio y potencia. El mejor precio del mercado, sin rodeos.",
    originalPrice: 49000,
    salePrice: 41900,
    badge: "Exclusivo",
    badgeColor: "red",
    features: ["12,000 millas", "AWD", "V6 3.8L", "Azul Marino"],
    expiresAt: "30 de Abril, 2026",
    imageGradient: "from-blue-950 via-indigo-950 to-slate-900",
    isHot: true,
  },
]
