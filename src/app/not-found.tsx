import Link from "next/link"
import { Button } from "@/components/Button"

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="mb-4 text-7xl font-bold text-primary">404</span>
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-muted">
        La página que buscás no existe o fue movida. Volvamos al inicio.
      </p>
      <Button className="mt-8" asChild>
        <Link href="/">Volver al inicio</Link>
      </Button>
    </main>
  )
}
