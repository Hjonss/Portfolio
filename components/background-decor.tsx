export function BackgroundDecor() {
  // Uses CSS variables from shadcn theme to ensure proper contrast and theming.
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)/0.08) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)/0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at 50% 10%, black 35%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 10%, black 35%, transparent 70%)",
        }}
      />
      {/* Soft radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(1200px 600px at 50% -10%, hsl(var(--muted)/0.2), transparent)",
        }}
      />
    </div>
  )
}
