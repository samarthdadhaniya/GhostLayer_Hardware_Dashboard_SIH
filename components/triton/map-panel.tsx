"use client"

import { useEffect, useMemo, useRef } from "react"
import { Card } from "@/components/ui/card"

type Device = {
  id: string
  name: string
  lat: number
  lng: number
  status: "online" | "offline"
  latencyMs: number
}

declare global {
  interface Window {
    L?: any
  }
}

const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
const LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"

const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [6.0, 68.0], // SW (approx India mainland)
  [37.5, 97.5], // NE
]
const INDIA_CENTER: [number, number] = [22.3511148, 78.6677428]

function loadLeaflet(): Promise<any> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return reject(new Error("No window"))
    if (window.L) return resolve(window.L)

    if (!document.querySelector('link[data-leaflet="css"]')) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = LEAFLET_CSS
      link.setAttribute("data-leaflet", "css")
      document.head.appendChild(link)
    }

    const existing = document.querySelector('script[data-leaflet="js"]') as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener("load", () => resolve(window.L))
      existing.addEventListener("error", reject)
      return
    }

    const script = document.createElement("script")
    script.src = LEAFLET_JS
    script.async = true
    script.defer = true
    script.crossOrigin = "anonymous"
    script.setAttribute("data-leaflet", "js")
    script.onload = () => resolve(window.L)
    script.onerror = reject
    document.head.appendChild(script)
  })
}

export function MapPanel({ devices }: { devices: Device[] }) {
  const mapElRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<any>(null)
  const markersRef = useRef<any>(null)

  const center = useMemo<[number, number]>(() => {
    if (!devices || devices.length === 0) return INDIA_CENTER
    const avgLat = devices.reduce((a, d) => a + d.lat, 0) / devices.length
    const avgLng = devices.reduce((a, d) => a + d.lng, 0) / devices.length
    return [avgLat, avgLng]
  }, [devices])

  useEffect(() => {
    let canceled = false

    async function init() {
      const L = await loadLeaflet()
      if (canceled) return

      if (!mapRef.current && mapElRef.current) {
        const map = L.map(mapElRef.current, {
          worldCopyJump: true,
          zoomControl: true,
          maxBounds: INDIA_BOUNDS,
          maxBoundsViscosity: 0.8,
        })
        map.setView(INDIA_CENTER, 5)

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map)

        mapRef.current = map
      }

      const map = mapRef.current
      if (!map) return

      if (!markersRef.current) {
        markersRef.current = L.layerGroup().addTo(map)
      } else {
        markersRef.current.clearLayers()
      }

      const latlngs: [number, number][] = []
      for (const d of devices || []) {
        const isOnline = d.status === "online"
        const color = isOnline ? "#10B981" : "#9CA3AF"
        const m = L.circleMarker([d.lat, d.lng], {
          radius: 6,
          color,
          weight: 2,
          fillColor: color,
          fillOpacity: 0.9,
        }).bindPopup(
          `<div style="font-size:12px">
            <div style="font-weight:600">${d.name}</div>
            <div style="color:#6b7280">${d.id}</div>
            <div style="margin-top:4px">
              Status: <strong>${d.status}</strong><br/>
              Latency: <strong>${d.latencyMs} ms</strong><br/>
              Coords: ${d.lat.toFixed(3)}, ${d.lng.toFixed(3)}
            </div>
          </div>`,
        )
        markersRef.current.addLayer(m)
        latlngs.push([d.lat, d.lng])
      }

      try {
        if (latlngs.length > 0) {
          map.fitBounds(latlngs, { padding: [40, 40], maxZoom: 7 })
        } else {
          map.setView(INDIA_CENTER, 5)
        }
      } catch {
        // ignore fit errors on first render
      }
    }

    init().catch(() => {
      // swallow script load errors; map just won't render
    })

    return () => {
      canceled = true
    }
  }, [devices])

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        try {
          mapRef.current.remove()
        } catch {}
        mapRef.current = null
      }
    }
  }, [])

  return (
    <Card className="p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide">Operational Map — India</h2>
        <div className="text-xs text-muted-foreground">OpenStreetMap</div>
      </div>

      <div className="relative">
        <div
          ref={mapElRef}
          className="h-[360px] w-full rounded-md border"
          aria-label="Device map of India"
          role="img"
        />
        <div className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-background/80 px-2 py-1 text-[11px] text-muted-foreground shadow-sm ring-1 ring-border">
          This is for demo purposes only
        </div>
      </div>
    </Card>
  )
}
