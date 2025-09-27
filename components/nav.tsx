import Link from "next/link"

export default function NavBar() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/50 bg-background/70 backdrop-blur">
      <nav className="flex max-w-10xl items-center justify-end px-4 py-3">
        <Link href="#" className="text-sm font-semibold text-foreground">
          HJ<span className="sr-only">Home</span>
        </Link>
        <ul className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
          <li>
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-foreground transition-colors">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
