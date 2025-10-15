"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from "recharts"

const PIE_DATA = [
  { name: "VHF", value: 58 },
  { name: "GSM", value: 27 },
  { name: "SAT", value: 15 },
]

const LINE_DATA = Array.from({ length: 10 }).map((_, i) => ({
  t: `${i}m`,
  VHF: -65 - (i % 3),
  GSM: -78 - (i % 4),
  SAT: -92 - (i % 2),
}))

const LAT_DATA = [
  { name: "VHF", avg: 45 },
  { name: "GSM", avg: 120 },
  { name: "SAT", avg: 380 },
]

const ALERT_TREND = Array.from({ length: 7 }).map((_, i) => ({
  d: `D${i + 1}`,
  critical: Math.floor(Math.random() * 6),
  info: Math.floor(Math.random() * 10),
}))

export function SecondaryPanels() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <NetworkIntelligence />
      <DeviceHealth />
      <CommandAnalytics />
      <OtaSettings />
    </div>
  )
}

function NetworkIntelligence() {
  const COLORS = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)"]
  return (
    <Card className="glow">
      <CardHeader>
        <CardTitle className="text-sm tracking-wide">Network Intelligence</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Uptime Distribution</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} dataKey="value" outerRadius={60} label>
                {PIE_DATA.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Signal Quality (RSSI)</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={LINE_DATA}>
              <CartesianGrid stroke="rgba(0,0,0,.06)" />
              <XAxis dataKey="t" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="VHF" stroke="var(--color-chart-1)" dot={false} />
              <Line type="monotone" dataKey="GSM" stroke="var(--color-chart-2)" dot={false} />
              <Line type="monotone" dataKey="SAT" stroke="var(--color-chart-3)" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Latency Monitor (ms)</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={LAT_DATA}>
              <CartesianGrid stroke="rgba(0,0,0,.06)" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avg" fill="var(--color-chart-3)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">AI Prediction Overlay</div>
          <div className="h-[160px] rounded-md border bg-muted relative overflow-hidden">
            <div className="absolute inset-6 rounded-md bg-[color-mix(in_oklab,var(--color-chart-1)_40%,white_60%)] opacity-60 animate-pulse" />
            <div className="absolute bottom-2 right-2 text-[11px] text-muted-foreground">Failover-prone regions</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DeviceHealth() {
  const devices = Array.from({ length: 8 }).map((_, i) => ({
    id: `Device-${i + 1}`,
    battery: 30 + ((i * 8) % 70),
    temp: 25 + ((i * 2) % 12),
    fw: `v1.${3 + (i % 3)}.${i}`,
    moduleActive: i % 2 === 0,
    tamper: i === 5,
  }))
  return (
    <Card className="glow">
      <CardHeader>
        <CardTitle className="text-sm tracking-wide">Device Health</CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {devices.map((d) => {
          const pct = d.battery
          const clr = pct > 66 ? "bg-[var(--color-chart-1)]" : pct > 33 ? "bg-[var(--color-chart-2)]" : "bg-destructive"
          return (
            <div key={d.id} className="rounded-md border p-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">{d.id}</div>
                <div
                  className={`size-2 rounded-full ${d.moduleActive ? "bg-[var(--color-chart-1)] animate-pulse" : "bg-muted"}`}
                  aria-label="module status"
                />
              </div>
              <div className="mt-2 h-2 w-full rounded bg-muted overflow-hidden">
                <div className={`h-full ${clr}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-2 text-xs grid grid-cols-2 gap-1">
                <div>Temp: {d.temp}°C</div>
                <div>FW: {d.fw}</div>
                <div className={`${d.tamper ? "text-destructive" : "text-muted-foreground"}`}>
                  {d.tamper ? "Tamper!" : "Secure"}
                </div>
                <div>Battery: {pct}%</div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

function CommandAnalytics() {
  return (
    <Card className="glow">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-sm tracking-wide">Command Analytics</CardTitle>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => console.log("[v0] Export CSV")}>
            Export CSV
          </Button>
          <Button size="sm" onClick={() => console.log("[v0] Export PDF")}>
            Export PDF
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <SummaryCard label="Active Units" value="24" />
        <SummaryCard label="Offline Units" value="2" />
        <SummaryCard label="Alerts (24h)" value="17" />
        <SummaryCard label="Avg Uptime" value="99.2%" />
        <SummaryCard label="Fastest Failover" value="<2s" />

        <div className="rounded-md border p-3 col-span-2">
          <div className="text-xs text-muted-foreground mb-2">Daily Alert Trends</div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={ALERT_TREND}>
              <CartesianGrid stroke="rgba(0,0,0,.06)" />
              <XAxis dataKey="d" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="critical" fill="var(--color-chart-3)" />
              <Bar dataKey="info" fill="var(--color-chart-2)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-md border p-3 col-span-3">
          <div className="text-xs text-muted-foreground mb-2">Network Usage Distribution</div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={PIE_DATA} dataKey="value" outerRadius={50} label>
                <Cell fill="var(--color-chart-1)" />
                <Cell fill="var(--color-chart-2)" />
                <Cell fill="var(--color-chart-3)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <div className="text-[11px] uppercase text-muted-foreground">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  )
}

function OtaSettings() {
  return (
    <Card className="glow">
      <CardHeader>
        <CardTitle className="text-sm tracking-wide">OTA Control & Settings</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Push Firmware Updates</div>
          <div className="flex items-center justify-between">
            <div className="text-sm">Secure Toggle</div>
            <button className="relative inline-flex size-10 items-center rounded-full bg-secondary">
              <span className="absolute left-1 size-6 rounded-full bg-[var(--color-chart-1)]" />
            </button>
          </div>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Manage Certificates</div>
          <div className="text-sm">Zero Trust Hierarchy</div>
          <ul className="mt-1 text-xs text-muted-foreground list-disc pl-4">
            <li>Root CA</li>
            <li>Mission Intermediate</li>
            <li>Device Leaf Certs</li>
          </ul>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Users</div>
          <div className="flex gap-2">
            <Button size="sm">Add User</Button>
            <Button variant="secondary" size="sm">
              Remove User
            </Button>
          </div>
        </div>
        <div className="rounded-md border p-3">
          <div className="text-xs text-muted-foreground mb-2">Alert Thresholds</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>{"<"} Battery 20%</div>
            <div>{"<"} RSSI -95 dBm</div>
            <div>{">"} Latency 500 ms</div>
            <div>{">"} TX silence 60 s</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
