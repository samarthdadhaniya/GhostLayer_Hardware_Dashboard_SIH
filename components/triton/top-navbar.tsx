"use client"

import { useEffect, useState } from "react"
import { Settings, Activity, Moon, Sun } from "lucide-react"
import { Card } from "@/components/ui/card"

export function TopNavbar() {
  const [now, setNow] = useState(new Date())
  const [theme, setTheme] = useState("light")

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    // Initialize theme from localStorage or system preference
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null
    const prefersDark =
      typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    const mode = stored || (prefersDark ? "dark" : "light")
    const root = document.documentElement
    if (mode === "dark") root.classList.add("dark")
    else root.classList.remove("dark")
    setTheme(mode)
  }, [])

  function toggleTheme() {
    const root = document.documentElement
    const isDark = root.classList.toggle("dark")
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {}
    setTheme(isDark ? "dark" : "light")
  }

  return (
    <header className="bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b">
      <div className="mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-6 rounded-md bg-primary" aria-hidden />
          <h1 className="text-lg md:text-xl font-semibold tracking-tight">Triton Console</h1>
          <span className="sr-only">Mission</span>
          <span className="hidden sm:inline-flex ml-3 px-3 py-1 rounded-md bg-secondary text-secondary-foreground text-xs">
            Mission: Sentinel-7
          </span>
        </div>

        <div className="text-center font-mono text-sm md:text-base">{now.toLocaleString()}</div>

        <div className="flex items-center gap-3">
          <QuickStat label="Active Units" value="24" />
          <QuickStat label="Alerts" value="3" variant="destructive" />
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-secondary/50 transition-colors"
            title="Toggle light/dark"
          >
            <Sun className="size-5 text-foreground hidden dark:block" />
            <Moon className="size-5 text-foreground block dark:hidden" />
          </button>
          <button aria-label="Settings" className="p-2 rounded-md hover:bg-secondary/50 transition-colors">
            <Settings className="size-5 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}

function QuickStat({
  label,
  value,
  variant = "default",
}: {
  label: string
  value: string
  variant?: "default" | "destructive"
}) {
  return (
    <Card className={`px-3 py-2 rounded-md border ${variant === "destructive" ? "border-destructive/40" : ""}`}>
      <div className="flex items-center gap-2">
        <Activity className={`size-4 ${variant === "destructive" ? "text-destructive" : "text-foreground/70"}`} />
        <div className="leading-none">
          <div className="text-[10px] uppercase text-muted-foreground">{label}</div>
          <div className="text-sm font-semibold">{value}</div>
        </div>
      </div>
    </Card>
  )
}
