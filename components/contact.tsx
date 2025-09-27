import { Mail, Phone, Github, Linkedin } from "lucide-react"

type ContactProps = {
  email: string
  phone: string
  id?: string
  githubUrl?: string
  linkedinUrl?: string
}

export default function Contact({ email, phone, id = "contact", githubUrl, linkedinUrl }: ContactProps) {
  return (
    <section id={id} aria-labelledby="contact-title" className="mx-auto max-w-3xl px-6 pb-20 scroll-mt-28">
      <h2 id="contact-title" className="text-pretty text-xl font-semibold tracking-tight">
        Contact
      </h2>

      <ul className="mt-4 grid gap-3 text-sm sm:text-base">
        <li>
          <a
            href={`mailto:${email}`}
            aria-label={`Email ${email}`}
            className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-primary/10 p-2 text-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="font-medium">{email}</div>
              </div>
            </div>
          </a>
        </li>

        <li>
          <a
            href={`tel:${phone}`}
            aria-label={`Call ${phone}`}
            className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-primary/10 p-2 text-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Phone</div>
                <div className="font-medium">{phone}</div>
              </div>
            </div>
          </a>
        </li>

        {githubUrl ? (
          <li>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile"
              className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-primary/10 p-2 text-primary">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs text-muted-foreground">GitHub</div>
                  <div className="font-medium break-all">{githubUrl}</div>
                </div>
              </div>
            </a>
          </li>
        ) : null}

        {linkedinUrl ? (
          <li>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open LinkedIn profile"
              className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-primary/10 p-2 text-primary">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs text-muted-foreground">LinkedIn</div>
                  <div className="font-medium break-all">{linkedinUrl}</div>
                </div>
              </div>
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  )
}
