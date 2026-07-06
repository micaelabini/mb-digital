"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Container } from "./Container"
import { Button } from "./Button"
import { cn } from "@/lib/utils"

const sections = ["hero", "servicios", "proyectos", "como-trabajo", "sobre-mi", "contacto"]

const navLinks = [
  { label: "Inicio", href: "/", section: "hero" },
  { label: "Servicios", href: "/#servicios", section: "servicios" },
  { label: "Proyectos", href: "/#proyectos", section: "proyectos" },
  { label: "Cómo trabajo", href: "/#como-trabajo", section: "como-trabajo" },
  { label: "Sobre mí", href: "/#sobre-mi", section: "sobre-mi" },
]

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    if (!isHome) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )

    for (const id of sections) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [isHome])

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, section: string) {
    if (isHome) {
      e.preventDefault()
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <Container>
        <nav className="flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            MB Digital
          </Link>

          <ul className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleClick(e, link.section)}
                  className={cn(
                    "text-sm transition-colors",
                    isHome && activeSection === link.section
                      ? "text-foreground font-medium"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button asChild>
              <Link
                href="/#contacto"
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault()
                    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
                  }
                }}
              >
                Contacto
              </Link>
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menú"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {isOpen && (
          <div className="border-t border-border pb-4 md:hidden">
            <ul className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleClick(e, link.section)}
                    className={cn(
                      "text-sm transition-colors",
                      isHome && activeSection === link.section
                        ? "text-foreground font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Button asChild className="w-full">
                  <Link
                    href="/#contacto"
                    onClick={(e) => {
                      if (isHome) {
                        e.preventDefault()
                        document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
                      }
                      setIsOpen(false)
                    }}
                  >
                    Contacto
                  </Link>
                </Button>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  )
}
