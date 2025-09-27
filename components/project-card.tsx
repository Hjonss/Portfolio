"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type ProjectCardProps = {
  title: string
  githubUrl: string
  imageSrc: string
  imageAlt: string
  role?: string
  description?: string
}

export default function ProjectCard({ title, githubUrl, imageSrc, imageAlt, role, description }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader>
        <CardTitle className="text-pretty text-xl">{title}</CardTitle>
        {role ? <p className="text-sm text-muted-foreground">{role}</p> : null}
      </CardHeader>
      <CardContent className="flex-grow">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title} on GitHub`}
          className="block rounded-md ring-1 ring-border hover:ring-ring focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="relative w-full overflow-hidden rounded-md bg-muted">
            <img
              src={imageSrc || "/placeholder.svg"}
              alt={imageAlt}
              className="h-auto w-full object-cover"
              width={1280}
              height={720}
              loading="lazy"
            />
          </div>
        </a>
        {description ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button asChild>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} code on GitHub`}>
            View on GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
