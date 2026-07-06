import { Section } from "@/components/Section"
import { Reveal } from "@/components/Reveal"

const items = [
  {
    number: "01",
    title: "Investigación y estrategia",
    description:
      "Entendemos tu negocio, tu audiencia y tu competencia antes de escribir una línea de código.",
  },
  {
    number: "02",
    title: "Diseño centrado en conversión",
    description:
      "Interfaces pensadas para guiar al usuario hacia la acción que importa: contactarte o comprar.",
  },
  {
    number: "03",
    title: "Desarrollo con propósito",
    description:
      "Código limpio, rápido y accesible. Tu sitio carga en segundos y funciona en cualquier dispositivo.",
  },
  {
    number: "04",
    title: "Resultados medibles",
    description:
      "Te entregamos métricas claras para que sepas exactamente qué está funcionando y qué mejorar.",
  },
]

export function Solucion() {
  return (
    <Section id="solucion">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
            La solución
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Estrategia + Diseño ={" "}
            <span className="gradient-text-primary">Resultados</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            No hacemos páginas bonitas por hacer. Cada línea de código y cada
            elemento visual tiene un propósito: convertir visitantes en clientes.
          </p>
        </div>
      </Reveal>
      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <div className="group flex gap-5 rounded-xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-card text-sm font-bold text-primary ring-1 ring-primary/10">
                {item.number}
              </span>
              <div>
                <h3 className="mb-1.5 font-semibold group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
