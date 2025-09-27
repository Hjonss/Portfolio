"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const FULL_TEXT = "Hello, I'm Hanzen Jonathan"

export function TypedHero() {
  const [text, setText] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setText(FULL_TEXT.slice(0, i + 1))
      i += 1
      if (i >= FULL_TEXT.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, 45)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative mx-auto max-w-5xl px-4 pt-16 pb-10 md:pt-24 md:pb-12">
      <div className="flex flex-col items-start gap-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs text-muted-foreground">
          GPA
          <span className="rounded-full bg-muted px-2 py-0.5 text-foreground/90">3.83</span>
        </div>

        <h1 className={cn("text-pretty font-sans text-3xl font-semibold tracking-tight text-foreground md:text-5xl")}>
          <span className="align-middle">{text}</span>
          <span
            className={cn(
              "ml-0.5 inline-block h-[1.2em] w-[2px] bg-foreground align-middle",
              done ? "animate-pulse" : "animate-none",
            )}
            aria-hidden="true"
          />
        </h1>

        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
          I build reliable, user-friendly web experiences. I care about clean code, performance, and thoughtful design.
        </p>

        <div className="flex items-center gap-3">
          <a href="#projects">
            <Button size="sm" className="font-medium">
              View Projects
            </Button>
          </a>
          <a href="#contact" className="text-sm text-primary underline-offset-4 hover:underline">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
