"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, AlertTriangle, BatteryLow, Satellite, UserPlus, MessageSquare } from "lucide-react"

type AlertType = "failover" | "man-down" | "low-battery" | "lost-contact"
type Severity = "critical" | "info"

const alertTypeIcon: Record<AlertType, React.ComponentType<any>> = {
  failover: AlertTriangle,
  "man-down": AlertTriangle,
  "low-battery": BatteryLow,
  "lost-contact": Satellite,
}

const MOCK_ALERTS = [
  { id: "a1", ts: "14:22:11", unit: "Unit-05", type: "failover", severity: "info" },
  { id: "a2", ts: "14:24:03", unit: "Unit-19", type: "man-down", severity: "critical" },
  { id: "a3", ts: "14:26:50", unit: "Unit-11", type: "low-battery", severity: "info" },
  { id: "a4", ts: "14:27:31", unit: "Unit-02", type: "lost-contact", severity: "critical" },
] as const

const DEVICES = Array.from({ length: 10 }).map((_, i) => ({
  id: `Unit-${String(i + 1).padStart(2, "0")}`,
  battery: 40 + ((i * 7) % 60),
  rssi: -90 + i * 3,
}))

export function RightSidebar() {
  const [filter, setFilter] = useState<"all" | "critical" | "info">("all")
  const alerts = useMemo(() => {
    if (filter === "all") return MOCK_ALERTS
    return MOCK_ALERTS.filter((a) => a.severity === filter)
  }, [filter])

  return (
    <div className="grid gap-4">
      <Card className="p-3 glow">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-wide">Alerts & Events</h3>
          <div className="flex gap-2">
            <Button variant={filter === "all" ? "default" : "secondary"} size="sm" onClick={() => setFilter("all")}>
              All
            </Button>
            <Button
              variant={filter === "critical" ? "default" : "secondary"}
              size="sm"
              onClick={() => setFilter("critical")}
            >
              Critical
            </Button>
            <Button variant={filter === "info" ? "default" : "secondary"} size="sm" onClick={() => setFilter("info")}>
              Info
            </Button>
          </div>
        </div>
        <div className="mt-3 space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {alerts.map((a) => {
            const Icon = alertTypeIcon[a.type as AlertType]
            const isCritical = a.severity === "critical"
            return (
              <div
                key={a.id}
                className={`rounded-md p-2 border flex items-center justify-between ${isCritical ? "border-destructive/60" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`size-4 ${isCritical ? "text-destructive blink-red" : "text-[var(--ring)]"}`} />
                  <div>
                    <div className="text-xs">
                      {a.ts} • {a.unit}
                    </div>
                    <div className="text-[11px] opacity-70 capitalize">{a.type.replace("-", " ")}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm">
                    Acknowledge
                  </Button>
                  {isCritical && (
                    <Button size="sm" className="bg-[var(--ring)] text-black hover:opacity-90">
                      Dispatch
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="p-3 glow">
        <h3 className="text-sm font-semibold tracking-wide">Device Summary</h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {DEVICES.map((d) => (
            <div key={d.id} className="rounded-md border p-2">
              <div className="text-xs">{d.id}</div>
              <div className="text-[11px] opacity-70">RSSI {d.rssi} dBm</div>
              <Progress value={d.battery} className="mt-1" aria-label={`${d.id} battery`} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-3 glow">
        <h3 className="text-sm font-semibold tracking-wide">Quick Actions</h3>
        <div className="mt-3 grid grid-cols-1 gap-2">
          <Button className="justify-start gap-2">
            <MessageSquare className="size-4" /> Broadcast Message
          </Button>
          <Button variant="secondary" className="justify-start gap-2">
            <CheckCircle2 className="size-4" /> Enable OTA Update
          </Button>
          <Button variant="secondary" className="justify-start gap-2">
            <UserPlus className="size-4" /> Mark Zone
          </Button>
        </div>
      </Card>
    </div>
  )
}
