import Image from "next/image"
import { Badge } from "./Badge"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  image?: string
  href?: string
}

const gradients = [
  "from-amber-200 via-amber-100 to-orange-200",
  "from-teal-200 via-cyan-100 to-emerald-200",
  "from-stone-200 via-amber-100 to-yellow-200",
  "from-orange-200 via-amber-100 to-rose-200",
  "from-emerald-200 via-teal-100 to-cyan-200",
  "from-violet-200 via-fuchsia-100 to-rose-200",
]

export function ProjectCard({ title, description, tags, image, href }: ProjectCardProps) {
  const gradient = gradients[title.length % gradients.length]
  const Wrapper = href ? "a" : "div"

  return (
    <Wrapper
      href={href}
      className="group block cursor-pointer rounded-xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/20"
    >
      <div className={`relative mb-4 aspect-video overflow-hidden rounded-lg ${!image ? `bg-gradient-to-br ${gradient}` : ""}`}>
        {image && (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
      </div>
      <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-primary">
        {title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-muted">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </Wrapper>
  )
}
