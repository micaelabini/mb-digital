import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { ScrollProgress } from "@/components/ScrollProgress"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const baseUrl = "https://mb-digital.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "MB Digital | Transformamos tu presencia digital",
    template: "%s | MB Digital",
  },
  description:
    "Transformamos tu presencia digital en resultados reales. Desarrollo web, branding y estrategia digital para empresas y emprendedores.",
  openGraph: {
    title: "MB Digital | Transformamos tu presencia digital",
    description:
      "Desarrollo web, branding y estrategia digital. Creamos experiencias digitales que impulsan tu negocio.",
    url: baseUrl,
    siteName: "MB Digital",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MB Digital",
    description:
      "Transformamos tu presencia digital en resultados reales.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
