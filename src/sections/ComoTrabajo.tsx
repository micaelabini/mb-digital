import { Section } from "@/components/Section"
import { Reveal } from "@/components/Reveal"

const steps = [
  {
    number: "01",
    title: "Descubrimiento",
    description:
      "Conversamos sobre tu negocio, tus objetivos y tu audiencia. Entiendo qué necesitas y cómo puedo ayudarte.",
  },
  {
    number: "02",
    title: "Estrategia",
    description:
      "Definimos el alcance, la arquitectura de la información y el plan de acción. Sabemos exactamente qué construir.",
  },
  {
    number: "03",
    title: "Diseño",
    description:
      "Creo prototipos y diseños centrados en la experiencia del usuario. Iteramos hasta que cada detalle esté perfecto.",
  },
  {
    number: "04",
    title: "Desarrollo",
    description:
      "Escribo código limpio y escalable. Desarrollo pensando en rendimiento, accesibilidad y SEO desde el día uno.",
  },
  {
    number: "05",
    title: "Lanzamiento",
    description:
      "Despliego tu proyecto, configuro todo lo necesario y te entrego las llaves. No te dejo solo después del lanzamiento.",
  },
]

export function ComoTrabajo() {
  return (
    <Section id="como-trabajo">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
            El proceso
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Cómo trabajo para lograr resultados
          </h2>
        </div>
      </Reveal>
      <div className="mt-16 space-y-8">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 100}>
            <div className="group relative grid gap-4 rounded-xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 md:grid-cols-[auto_1fr] md:gap-8 md:p-8">
              <div className="flex flex-col items-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-card text-lg font-bold text-primary ring-1 ring-primary/10 transition-transform duration-300 group-hover:scale-110">
                  {step.number}
                </span>
                {index < steps.length - 1 && (
                  <div className="mt-2 h-full w-0.5 bg-gradient-to-b from-primary/20 to-transparent" />
                )}
              </div>
              <div className="pb-4 md:pb-0">
                <h3 className="mb-2 text-xl font-semibold group-hover:text-primary transition-colors">{step.title}</h3>
                <p className="text-muted">{step.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
