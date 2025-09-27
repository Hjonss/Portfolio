export default function BackgroundEffect() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-[-20%] opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(600px 600px at 15% 10%, hsl(var(--primary)) 0%, transparent 60%), radial-gradient(700px 700px at 85% 0%, hsl(var(--muted)) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--foreground) / 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[color:transparent]" />
    </div>
  )
}
