import { Section } from "@/components/Section"
import { ContactForm } from "@/components/ContactForm"
import { Reveal } from "@/components/Reveal"

export function Contacto() {
  return (
    <Section id="contacto" className="relative bg-gradient-hero">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <Reveal>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
            Contacto
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            ¿Listo para transformar tu presencia digital?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Cuéntame sobre tu proyecto y te responderé en menos de 24 horas con
            ideas concretas para impulsar tu negocio.
          </p>
          <div className="mt-10 mx-auto max-w-md">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
