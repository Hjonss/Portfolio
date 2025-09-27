import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Props = {
  title: string
  role: string
  description?: string
  imageSrc?: string
  githubUrl: string
  className?: string
}

export function PortfolioProjectCard({
  title,
  role,
  description,
  imageSrc = "/project-website-screenshot.jpg",
  githubUrl,
  className,
}: Props) {
  return (
    <Card className={cn("overflow-hidden border-border/60", className)}>
      <Link href={githubUrl} target="_blank" rel="noreferrer noopener">
        <CardHeader className="space-y-1">
          <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{role}</p>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border/60 bg-muted">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={`${title} screenshot`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
          </div>
          {description ? <p className="text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
          <span className="text-sm text-primary underline-offset-7 hover:underline">View on GitHub</span>
        </CardContent>
      </Link>
    </Card>
  )
}
