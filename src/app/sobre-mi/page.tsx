import type { Metadata } from "next"
import { Section } from "@/components/Section"
import { Button } from "@/components/Button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Conocé quién está detrás de MB Digital. Mi experiencia, valores y cómo puedo ayudarte.",
}

export default function SobreMiPage() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-4 text-sm font-medium text-primary">Sobre mí</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Hola, soy Mica
          </h1>
          <div className="mt-6 aspect-square max-w-xs rounded-2xl bg-muted-background" />
        </div>

        <div className="space-y-6">
          <p className="text-lg leading-relaxed text-muted">
            Soy desarrolladora web especializada en crear experiencias digitales
            que conectan marcas con personas. Creo en el poder del diseño
            estratégico y el código limpio para construir proyectos que
            realmente funcionan.
          </p>

          <p className="leading-relaxed text-muted">
            Mi enfoque combina pensamiento estratégico con ejecución técnica.
            No solo construyo sitios web: construyo herramientas digitales que
            impulsan negocios, generan confianza y convierten visitantes en
            clientes.
          </p>

          <p className="leading-relaxed text-muted">
            Trabajo con empresas, emprendedores y agencias que valoran la
            calidad, la claridad y los resultados medibles. Mi objetivo
            es que cada proyecto no solo se vea bien, sino que cumpla su
            propósito: hacer crecer tu negocio.
          </p>

          <h2 className="pt-4 text-xl font-semibold">Lo que valoro</h2>
          <ul className="space-y-3">
            {[
              {
                title: "Claridad sobre todo",
                desc: "Prefero decir las cosas como son. Sin vueltas, sin promesas vacías.",
              },
              {
                title: "Calidad > cantidad",
                desc: "Un proyecto bien hecho vale más que diez proyectos a medias.",
              },
              {
                title: "Resultados medibles",
                desc: "Si no se puede medir, no se puede mejorar. Cada proyecto tiene métricas claras.",
              },
            ].map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div>
                  <strong>{item.title}:</strong>{" "}
                  <span className="text-muted">{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Button asChild>
              <Link href="/contacto">Trabajemos juntos</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
