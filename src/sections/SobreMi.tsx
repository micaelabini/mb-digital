import Link from "next/link"
import { Section } from "@/components/Section"
import { Button } from "@/components/Button"
import { Reveal } from "@/components/Reveal"

export function SobreMi() {
  return (
    <Section id="sobre-mi">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-3 py-1 text-xs font-medium text-primary sm:px-4 sm:py-1.5">
            Sobre mí
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Detrás de <span className="gradient-text-primary">MB Digital</span>
          </h2>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-8 sm:gap-12 md:mt-12 md:grid-cols-[1fr_2fr]">
        <Reveal delay={100}>
          <div className="mx-auto aspect-square max-w-xs rounded-2xl bg-gradient-to-br from-amber-200 via-amber-100 to-orange-200 md:mx-0 md:max-w-none" />
        </Reveal>
        <div className="flex flex-col justify-center space-y-4">
          <Reveal delay={150}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Soy desarrolladora web apasionada por crear experiencias digitales
              que conectan marcas con personas. Creo en el diseño estratégico y
              el código limpio para construir proyectos que realmente funcionan.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Trabajo con empresas, emprendedores y agencias que valoran la
              calidad, la claridad y los resultados medibles. Mi objetivo es que
              cada proyecto no solo se vea bien, sino que cumpla su propósito:
              hacer crecer tu negocio.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="pt-2">
              <Button variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/sobre-mi">Conocé más sobre mí</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
