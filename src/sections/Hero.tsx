import Link from "next/link"
import { Container } from "@/components/Container"
import { Button } from "@/components/Button"
import { Reveal } from "@/components/Reveal"

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-hero py-20 md:py-36">
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      <Container className="relative text-center">
        <Reveal>
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
            Desarrollo digital estratégico
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Transformamos tu presencia digital en{" "}
            <span className="gradient-text-primary">resultados reales</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Creemos estrategias digitales que conectan tu marca con las personas
            adecuadas. Sitios web, branding y contenido que impulsan tu negocio.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/contacto">Hablemos de tu proyecto</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/proyectos">Ver proyectos</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
