import { Card } from "./Card"

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <Card className="group">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-card text-primary ring-1 ring-primary/10 transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </Card>
  )
}
