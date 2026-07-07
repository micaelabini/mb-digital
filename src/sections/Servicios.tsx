import { Section } from "@/components/Section"
import { ServiceCard } from "@/components/ServiceCard"
import { Reveal } from "@/components/Reveal"
import { Container } from "@/components/Container"

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Desarrollo Web",
    description:
      "Sitios web y aplicaciones modernas con tecnologías de punta. Rápidos, seguros y optimizados para conversión.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h16" />
        <path d="M6 16l6-12 6 12" />
        <path d="M8 12h8" />
      </svg>
    ),
    title: "Branding Digital",
    description:
      "Identidad visual coherente que comunica tu esencia y te diferencia en un mercado saturado.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    title: "Consultoría Digital",
    description:
      "Diagnóstico y estrategia para mejorar tu presencia online. Te ayudo a definir el rumbo digital de tu negocio.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20" />
        <path d="M12 2v20" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    title: "Rediseño y Migración",
    description:
      "Transformamos sitios existentes en experiencias modernas y funcionales sin perder posicionamiento SEO.",
  },
]

export function Servicios() {
  return (
    <Section id="servicios">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5">
            Servicios
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Lo que puedo hacer por tu negocio
          </h2>
        </div>
      </Reveal>
      <Container className="mt-10 grid gap-4 sm:gap-6 md:mt-12 md:grid-cols-2">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 100}>
            <ServiceCard {...service} />
          </Reveal>
        ))}
      </Container>
    </Section>
  )
}
