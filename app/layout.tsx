import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Marcely & Pantin | Automotive Sales — Real Offers. Real People.",
  description:
    "Marcely & Pantin: El equipo automotriz construido sobre transparencia y resultados reales. Ofertas del mes, inventario verificado, financiamiento accesible. Miami, FL.",
  keywords: [
    "carros en venta Miami",
    "autos usados Florida",
    "concesionario transparente",
    "Marcely Pantin",
    "carros baratos Miami",
    "financiamiento auto crédito",
    "ITIN auto loan",
    "used cars Miami",
  ],
  openGraph: {
    title: "Marcely & Pantin Automotive",
    description: "Real offers. Real people. ENFÓCATE.",
    type: "website",
    locale: "es_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#0D0D0D",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
