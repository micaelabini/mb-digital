import type { Metadata } from "next"
import { Section } from "@/components/Section"
import { ProjectCard } from "@/components/ProjectCard"
import { Button } from "@/components/Button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Conocé los proyectos en los que he trabajado. Desarrollo web, branding y estrategia digital.",
}

const projects = [
  {
    title: "E-commerce Sustentable",
    description:
      "Tienda online con enfoque en sostenibilidad. Diseño limpio, experiencia de compra fluida y optimización para conversión.",
    tags: ["Next.js", "Stripe", "TailwindCSS"],
    // image: "/images/eco-commerce.jpg",
  },
  {
    title: "Landing para Startup Fintech",
    description:
      "Landing page de alto impacto para una fintech en etapa temprana. Diseño estratégico enfocado en captación de leads.",
    tags: ["React", "Framer Motion", "TypeScript"],
    // image: "/images/fintech-landing.jpg",
  },
  {
    title: "Portal Corporativo",
    description:
      "Sitio corporativo con CMS headless. Rendimiento excepcional, SEO optimizado y administración de contenido sencilla.",
    tags: ["Next.js", "Sanity", "Vercel"],
    // image: "/images/corporate-portal.jpg",
  },
  {
    title: "App de Gestión de Proyectos",
    description:
      "Aplicación web para gestión de tareas y equipos. Interfaz intuitiva y colaboración en tiempo real.",
    tags: ["Next.js", "PostgreSQL", "WebSocket"],
    // image: "/images/project-management.jpg",
  },
  {
    title: "Rediseño de Marca Personal",
    description:
      "Identidad visual completa para un profesional independiente. Desde el logo hasta la presencia digital.",
    tags: ["Figma", "Branding", "Webflow"],
    // image: "/images/branding.jpg",
  },
  {
    title: "Blog Corporativo con CMS",
    description:
      "Plataforma de contenido con editor visual, optimización SEO y analytics integrados.",
    tags: ["Next.js", "Sanity", "TailwindCSS"],
    // image: "/images/blog-cms.jpg",
  },
]

export default function ProyectosPage() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
          Portfolio
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Proyectos
        </h1>
        <p className="mt-4 text-lg text-muted">
          Una muestra de los trabajos que he realizado. Cada uno con su propio
          desafío y solución.
        </p>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button variant="outline" asChild>
          <Link href="/contacto">¿Tenés un proyecto? Hablemos</Link>
        </Button>
      </div>
    </Section>
  )
}
