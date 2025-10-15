"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutDashboard, Satellite, Activity, Map, Bell, Settings, Radar } from "lucide-react"

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Radar, label: "Missions", href: "/missions" },
  { icon: Satellite, label: "Devices", href: "/devices" },
  { icon: Map, label: "Analytics", href: "/analytics" },
  { icon: Bell, label: "Alerts", href: "/alerts" },
  { icon: Activity, label: "OTA Control", href: "/ota-control" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function LeftSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <Card className="p-3 h-full sticky top-4 glow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded-md bg-primary" aria-hidden />
          <span className="font-semibold tracking-wide">Triton</span>
        </div>
        <Button variant="secondary" size="sm" onClick={() => setCollapsed((c) => !c)} aria-pressed={collapsed}>
          {collapsed ? "Expand" : "Collapse"}
        </Button>
      </div>

      <nav className="mt-4 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition ${
                active ? "bg-accent text-foreground" : "hover:bg-secondary/60"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <item.icon className={`size-5 ${active ? "text-foreground" : "text-muted-foreground"}`} />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      <div className="mt-6">
        <div className="text-xs uppercase text-muted-foreground">Mission Selector</div>
        <Select defaultValue="sentinel-7">
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="Choose mission" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sentinel-7">Sentinel-7</SelectItem>
            <SelectItem value="raven-3">Raven-3</SelectItem>
            <SelectItem value="atlas-2">Atlas-2</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6">
        <div className="text-xs uppercase text-muted-foreground mb-2">Filters</div>
        <div className="grid grid-cols-2 gap-2">
          <Badge variant="secondary" className="justify-center cursor-pointer hover:bg-secondary/80">
            Unit
          </Badge>
          <Badge variant="secondary" className="justify-center cursor-pointer hover:bg-secondary/80">
            Zone
          </Badge>
          <Badge variant="secondary" className="justify-center cursor-pointer hover:bg-secondary/80">
            Status
          </Badge>
          <Badge variant="secondary" className="justify-center cursor-pointer hover:bg-secondary/80">
            Network
          </Badge>
        </div>
      </div>
    </Card>
  )
}
