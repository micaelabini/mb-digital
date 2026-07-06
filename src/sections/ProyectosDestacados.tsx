import Link from "next/link"
import { Section } from "@/components/Section"
import { ProjectCard } from "@/components/ProjectCard"
import { Button } from "@/components/Button"
import { Reveal } from "@/components/Reveal"

const featuredProjects = [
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
]

export function ProyectosDestacados() {
  return (
    <Section id="proyectos" className="relative bg-muted-background">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-accent/20 bg-accent-light px-4 py-1.5 text-xs font-medium text-accent">
              Proyectos
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Trabajos que hablan por sí solos
            </h2>
            <p className="mt-4 text-muted">
              Cada proyecto es único y está pensado para resolver problemas reales.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/proyectos">Ver todos los proyectos</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
