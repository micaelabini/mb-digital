import type { Metadata } from "next"
import { Section } from "@/components/Section"
import { Button } from "@/components/Button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cómo trabajo",
  description:
    "Conocé mi proceso de trabajo: desde la primera conversación hasta el lanzamiento y más allá.",
}

const steps = [
  {
    number: "01",
    title: "Descubrimiento",
    description:
      "Agendamos una llamada sin compromiso. Hablamos de tu negocio, tus objetivos, tus dolores y lo que esperás lograr. Esta etapa es clave porque me permite entender si puedo ayudarte y cómo.",
    details: [
      "Llamada de 30-45 minutos",
      "Entendemos tu audiencia y competencia",
      "Definimos objetivos claros",
    ],
  },
  {
    number: "02",
    title: "Propuesta y planificación",
    description:
      "Si hay química y veo que puedo sumar valor, te preparo una propuesta detallada con alcance, timelines, entregables y presupuesto. Sin vueltas ni letra chica.",
    details: [
      "Propuesta clara y detallada",
      "Timeline realista",
      "Sin compromiso hasta que approves",
    ],
  },
  {
    number: "03",
    title: "Diseño y prototipado",
    description:
      "Antes de escribir código, diseño la experiencia. Creo prototipos interactivos para que veas exactamente cómo va a lucir y sentir tu proyecto antes de desarrollarlo.",
    details: [
      "Wireframes y prototipos",
      "Feedback iterativo",
      "Aprobación antes de desarrollo",
    ],
  },
  {
    number: "04",
    title: "Desarrollo",
    description:
      "Con el diseño aprobado, paso a código. Desarrollo con las mejores prácticas, pensando en rendimiento, SEO, accesibilidad y escalabilidad desde el primer commit.",
    details: [
      "Código limpio y modular",
      "Mobile-first responsive",
      "Optimización de rendimiento",
    ],
  },
  {
    number: "05",
    title: "Testing y lanzamiento",
    description:
      "Pruebo todo a fondo, corro rutas críticas, optimizo tiempos de carga y me aseguro de que todo funcione perfecto. Después lo desplegamos y te entrego el proyecto listo.",
    details: [
      "Testing cross-browser",
      "Optimización de rendimiento",
      "Despliegue y configuración",
    ],
  },
  {
    number: "06",
    title: "Soporte y crecimiento",
    description:
      "El lanzamiento es solo el comienzo. Te ofrezco soporte continuo, métricas de rendimiento y mejoras iterativas para que tu proyecto siga creciendo.",
    details: [
      "Soporte post-lanzamiento",
      "Analytics y reporting",
      "Mejora continua",
    ],
  },
]

export default function ComoTrabajoPage() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium text-primary">Metodología</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Cómo trabajo
        </h1>
        <p className="mt-4 text-lg text-muted">
          Un proceso probado que minimiza riesgos y maximiza resultados. Desde
          la idea hasta el lanzamiento y más allá.
        </p>
      </div>

      <div className="mt-20 space-y-16">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="relative grid gap-8 md:grid-cols-[auto_1fr]"
          >
            <div className="flex flex-col items-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {step.number}
              </span>
              {index < steps.length - 1 && (
                <div className="mt-2 h-full w-px bg-border" />
              )}
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-semibold">{step.title}</h2>
              <p className="mb-6 leading-relaxed text-muted">
                {step.description}
              </p>
              <ul className="space-y-2">
                {step.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button size="lg" asChild>
          <Link href="/contacto">Empecemos con tu proyecto</Link>
        </Button>
      </div>
    </Section>
  )
}
