import Link from "next/link"
import { Container } from "@/components/Container"
import { Button } from "@/components/Button"
import { Reveal } from "@/components/Reveal"

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-hero py-16 sm:py-20 md:py-36">
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      <Container className="relative text-center">
        <Reveal>
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5">
            Desarrollo digital estratégico
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl lg:text-7xl">
            Transformamos tu presencia digital en{" "}
            <span className="gradient-text-primary">resultados reales</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:mt-6 md:text-xl">
            Creemos estrategias digitales que conectan tu marca con las personas
            adecuadas. Sitios web, branding y contenido que impulsan tu negocio.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 md:mt-10">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/contacto">Hablemos de tu proyecto</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
              <Link href="/proyectos">Ver proyectos</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
