"use client"

export default function DemoNote({ position = "right" }: { position?: "left" | "right" }) {
  const side = position === "left" ? "left-3" : "right-3"
  return (
    <div
      aria-label="Demo banner"
      className={`pointer-events-none fixed bottom-3 ${side} z-50 rounded-md border border-border bg-card/90 px-2 py-1 text-xs text-muted-foreground shadow-sm backdrop-blur`}
    >
      This is for demo purposes only
    </div>
  )
}
