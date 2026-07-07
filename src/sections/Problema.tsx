import { Section } from "@/components/Section"
import { Reveal } from "@/components/Reveal"

const items = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Sin dirección clara",
    description:
      "Tu sitio existe pero no sabes si está funcionando. Sin métricas, sin objetivos, sin rumbo.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
    title: "Diseño genérico",
    description:
      "Plantillas que no reflejan tu esencia. Tu marca se pierde entre miles de sitios iguales.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
    title: "Baja conversión",
    description:
      "Recibes visitas pero no se traducen en clientes. Faltan llamados a la acción efectivos.",
  },
]

export function Problema() {
  return (
    <Section id="problema" className="relative bg-muted-background">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-accent/20 bg-accent-light px-3 py-1 text-xs font-medium text-accent sm:px-4 sm:py-1.5">
              El desafío
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Tu negocio merece más que estar en internet
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg md:mt-6">
              Tener un sitio web no basta. Muchas marcas invierten en presencia
              digital pero no ven resultados porque falta estrategia, claridad y un
              diseño que realmente conecte con su audiencia.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:gap-6 md:mt-16 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 150}>
              <div className="group rounded-xl border border-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-red-200/50 sm:p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-500 ring-1 ring-red-100">
                  {item.icon}
                </div>
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
