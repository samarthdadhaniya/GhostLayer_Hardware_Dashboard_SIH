"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function KpiCards({
  total,
  online,
  offline,
  avgLatency,
  alertsHigh,
  alertsMedium,
  className,
}: {
  total: number
  online: number
  offline: number
  avgLatency: number
  alertsHigh: number
  alertsMedium: number
  className?: string
}) {
  const items = [
    { label: "Total Devices", value: total.toString() },
    { label: "Online", value: online.toString() },
    { label: "Offline", value: offline.toString() },
    { label: "Avg Latency", value: `${avgLatency} ms` },
    { label: "High Alerts", value: alertsHigh.toString() },
    { label: "Medium Alerts", value: alertsMedium.toString() },
  ]
  return (
    <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6", className)}>
      {items.map((i) => (
        <Card key={i.label} className="border-border">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">{i.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold md:text-2xl">{i.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
