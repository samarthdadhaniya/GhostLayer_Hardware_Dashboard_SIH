"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPanel } from "@/components/triton/map-panel"
import { KpiCards } from "./kpi-cards"
import { ActivityTable } from "./activity-table"
import DevicesTable from "./devices-table"
import DemoNote from "./demo-note"

type DevicesResponse = {
  devices: {
    id: string
    name: string
    lat: number
    lng: number
    status: "online" | "offline"
    latencyMs: number
    batteryPct?: number
    firmware?: string
    lastSeen?: string
    rssi?: number
    packetLoss?: number
    uptimePct?: number
    network?: string
  }[]
}
type ActivityResponse = {
  activity: {
    id: string
    deviceId: string
    deviceName: string
    timestamp: string
    event: string
    severity: "low" | "medium" | "high"
  }[]
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function DashboardShell() {
  const { data: devicesRes } = useSWR<DevicesResponse>("/api/devices", fetcher, { refreshInterval: 8000 })
  const { data: activityRes } = useSWR<ActivityResponse>("/api/activity", fetcher, { refreshInterval: 10000 })

  const devices = devicesRes?.devices ?? []
  const total = devices.length
  const online = devices.filter((d) => d.status === "online").length
  const offline = total - online
  const avgLatency =
    devices.length > 0 ? Math.round(devices.reduce((a, d) => a + (d.latencyMs || 0), 0) / devices.length) : 0
  const alertsHigh = (activityRes?.activity ?? []).filter((a) => a.severity === "high").length
  const alertsMedium = (activityRes?.activity ?? []).filter((a) => a.severity === "medium").length

  return (
    <>
      <KpiCards
        total={total}
        online={online}
        offline={offline}
        avgLatency={avgLatency}
        alertsHigh={alertsHigh}
        alertsMedium={alertsMedium}
      />
      <MapPanel devices={devices} />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityTable activity={activityRes?.activity ?? []} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Devices</CardTitle>
        </CardHeader>
        <CardContent>
          <DevicesTable devices={devices} />
        </CardContent>
      </Card>
      <DemoNote position="right" />
    </>
  )
}
