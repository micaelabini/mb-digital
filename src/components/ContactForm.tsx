"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { Button } from "./Button"
import { cn } from "@/lib/utils"

interface ContactFormProps {
  className?: string
}

interface FieldErrors {
  name?: string
  email?: string
  message?: string
}

function validate(name: string, email: string, message: string): FieldErrors {
  const errors: FieldErrors = {}
  if (!name.trim()) errors.name = "El nombre es obligatorio"
  else if (name.trim().length < 2) errors.name = "Mínimo 2 caracteres"

  if (!email.trim()) errors.email = "El email es obligatorio"
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Email inválido"

  if (!message.trim()) errors.message = "El mensaje es obligatorio"
  else if (message.trim().length < 10) errors.message = "Mínimo 10 caracteres"

  return errors
}

export function ContactForm({ className = "" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [touched, setTouched] = useState<Set<string>>(new Set())
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" })

  const errors = validate(formData.name, formData.email, formData.message)
  const hasErrors = Object.keys(errors).length > 0

  function handleBlur(field: string) {
    setTouched((prev) => new Set(prev).add(field))
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTouched(new Set(["name", "email", "message"]))
    if (hasErrors) return

    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error()
      setStatus("success")
      setFormData({ name: "", email: "", company: "", message: "" })
      setTouched(new Set())
    } catch {
      setStatus("error")
    }
  }

  function inputClass(field: keyof FieldErrors) {
    return cn(
      "w-full rounded-lg border bg-white/80 px-4 py-2.5 text-sm backdrop-blur-sm transition-all duration-200",
      "focus:bg-white focus:outline-none focus:ring-2",
      touched.has(field) && errors[field]
        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
        : "border-border focus:border-primary focus:ring-primary/20"
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`} noValidate>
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
          value={formData.name}
          onChange={handleChange}
          onBlur={() => handleBlur("name")}
          className={inputClass("name")}
        />
        {touched.has("name") && errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name}</p>
        )}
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
          value={formData.email}
          onChange={handleChange}
          onBlur={() => handleBlur("email")}
          className={inputClass("email")}
        />
        {touched.has("email") && errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email}</p>
        )}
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
          value={formData.company}
          onChange={handleChange}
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
          value={formData.message}
          onChange={handleChange}
          onBlur={() => handleBlur("message")}
          className={inputClass("message")}
        />
        {touched.has("message") && errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message}</p>
        )}
      </div>

      <Button type="submit" disabled={status === "sending"} className="w-full">
        {status === "sending" ? (
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Enviando...
          </span>
        ) : (
          "Enviar mensaje"
        )}
      </Button>

      {status === "success" && (
        <p className="animate-fade-slide-up text-center text-sm font-medium text-accent">
          ¡Mensaje enviado con éxito! Te responderé pronto.
        </p>
      )}

      {status === "error" && (
        <p className="animate-fade-slide-up text-center text-sm font-medium text-red-500">
          Hubo un error al enviar. Intentalo de nuevo o escribime directamente a{" "}
          <strong>mica@mbdigital.com</strong>
        </p>
      )}
    </form>
  )
}
