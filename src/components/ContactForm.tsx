"use client"

import { useState, type FormEvent } from "react"
import { Button } from "./Button"

interface ContactFormProps {
  className?: string
}

export function ContactForm({ className = "" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement)?.value || "",
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error()
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
          Nombre
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Tu nombre"
          className="w-full rounded-lg border border-border bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm transition-all duration-200 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="tu@email.com"
          className="w-full rounded-lg border border-border bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm transition-all duration-200 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
          Empresa (opcional)
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="Nombre de tu empresa"
          className="w-full rounded-lg border border-border bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm transition-all duration-200 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Contame sobre tu proyecto..."
          className="w-full rounded-lg border border-border bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm transition-all duration-200 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <Button type="submit" disabled={status === "sending"} className="w-full">
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </Button>
      {status === "success" && (
        <p className="text-center text-sm text-accent font-medium">
          ¡Mensaje enviado con éxito! Te responderé pronto.
        </p>
      )}
      {status === "error" && (
        <p className="text-center text-sm text-red-500 font-medium">
          Hubo un error al enviar. Intentalo de nuevo o escribime a <strong>mica@mbdigital.com</strong>
        </p>
      )}
    </form>
  )
}
