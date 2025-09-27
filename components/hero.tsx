"use client"

import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

type HeroProps = {
  name: string
  gpa: string
}

export default function Hero({ name, gpa }: HeroProps) {
  const [typed, setTyped] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      setTyped(name.slice(0, i + 1))
      i += 1
      if (i >= name.length) {
        clearInterval(id)
        setDone(true)
      }
    }, 45)
    return () => clearInterval(id)
  }, [name])

  return (
    <header className="w-full py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h1 className="text-balance text-4xl sm:text-5xl font-semibold tracking-tight">
          {typed}
          <span
            aria-hidden="true"
            className={`ml-0.5 inline-block h-[1.2em] w-[2px] bg-foreground align-middle ${done ? "animate-pulse" : ""}`}
          />
        </h1>
        <div className="mt-4 flex justify-center">
          <Badge variant="secondary" className="text-sm sm:text-base">
            GPA {gpa}
          </Badge>
        </div>
      </div>
    </header>
  )
}
