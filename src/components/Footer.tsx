import { Container } from "./Container"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} MB Digital. Todos los derechos
            reservados.
          </p>
          <p className="text-sm text-muted">
            Hecho con dedicación para impulsar tu negocio.
          </p>
        </div>
      </Container>
    </footer>
  )
}
