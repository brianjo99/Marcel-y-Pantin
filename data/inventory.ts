export interface Vehicle {
  id: string
  year: number
  make: string
  model: string
  trim: string
  price: number
  mileage: number
  transmission: string
  fuel: string
  color: string
  imageGradient: string
  status: "available" | "pending" | "sold"
  tags: string[]
}

export const featuredInventory: Vehicle[] = [
  {
    id: "1",
    year: 2022,
    make: "Toyota",
    model: "Camry",
    trim: "SE",
    price: 23900,
    mileage: 28000,
    transmission: "Automático",
    fuel: "Gasolina",
    color: "Blanco Perlado",
    imageGradient: "from-slate-700 via-blue-900 to-slate-800",
    status: "available",
    tags: ["Bajo Millaje", "Como Nuevo"],
  },
  {
    id: "2",
    year: 2021,
    make: "Honda",
    model: "CR-V",
    trim: "EX",
    price: 27500,
    mileage: 35000,
    transmission: "Automático",
    fuel: "Gasolina",
    color: "Gris Moderno",
    imageGradient: "from-zinc-700 via-zinc-800 to-gray-900",
    status: "available",
    tags: ["Familia", "AWD"],
  },
  {
    id: "3",
    year: 2023,
    make: "Kia",
    model: "Telluride",
    trim: "SX",
    price: 41900,
    mileage: 12000,
    transmission: "Automático",
    fuel: "V6 3.8L",
    color: "Azul Marino",
    imageGradient: "from-blue-900 via-indigo-900 to-slate-900",
    status: "available",
    tags: ["Premium", "3 Filas", "Casi Nuevo"],
  },
  {
    id: "4",
    year: 2020,
    make: "BMW",
    model: "3 Series",
    trim: "330i",
    price: 32900,
    mileage: 42000,
    transmission: "Automático",
    fuel: "Gasolina",
    color: "Negro Jet",
    imageGradient: "from-gray-900 via-slate-800 to-zinc-900",
    status: "available",
    tags: ["Lujo", "Sport", "Europeo"],
  },
  {
    id: "5",
    year: 2022,
    make: "Ford",
    model: "F-150",
    trim: "XLT",
    price: 38500,
    mileage: 22000,
    transmission: "Automático",
    fuel: "EcoBoost V6",
    color: "Azul Oxford",
    imageGradient: "from-blue-800 via-slate-800 to-blue-950",
    status: "pending",
    tags: ["Camioneta", "4x4", "Potente"],
  },
  {
    id: "6",
    year: 2021,
    make: "Hyundai",
    model: "Tucson",
    trim: "N Line",
    price: 24900,
    mileage: 31000,
    transmission: "Automático",
    fuel: "Gasolina",
    color: "Rojo Sunset",
    imageGradient: "from-red-900 via-slate-900 to-zinc-900",
    status: "available",
    tags: ["Sport", "Eficiente", "Estilo"],
  },
]
