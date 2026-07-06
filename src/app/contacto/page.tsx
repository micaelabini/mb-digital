import type { Metadata } from "next"
import { Section } from "@/components/Section"
import { ContactForm } from "@/components/ContactForm"

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "¿Listo para transformar tu presencia digital? Contame sobre tu proyecto y te responderé en menos de 24 horas.",
}

export default function ContactoPage() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
            Contacto
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Trabajemos juntos
          </h1>
          <p className="mt-4 text-lg text-muted">
            Contame sobre tu proyecto y te responderé en menos de 24 horas con
            ideas concretas para impulsar tu negocio.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
