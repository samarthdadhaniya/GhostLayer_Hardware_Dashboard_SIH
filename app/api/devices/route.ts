export const dynamic = "force-dynamic"

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

// seed demo devices roughly distributed globally
const INDIA_BOUNDS = { minLat: 6.0, maxLat: 37.5, minLng: 68.0, maxLng: 97.5 }
function clampIndia(lat: number, lng: number) {
  const cLat = Math.min(Math.max(lat, INDIA_BOUNDS.minLat), INDIA_BOUNDS.maxLat)
  const cLng = Math.min(Math.max(lng, INDIA_BOUNDS.minLng), INDIA_BOUNDS.maxLng)
  return { lat: cLat, lng: cLng }
}

const baseDevices = [
  { id: "dev-2001", name: "Mumbai-Alpha", lat: 19.076, lng: 72.8777 },
  { id: "dev-2002", name: "Delhi-Bravo", lat: 28.6139, lng: 77.209 },
  { id: "dev-2003", name: "Bengaluru-Charlie", lat: 12.9716, lng: 77.5946 },
  { id: "dev-2004", name: "Hyderabad-Delta", lat: 17.385, lng: 78.4867 },
  { id: "dev-2005", name: "Chennai-Echo", lat: 13.0827, lng: 80.2707 },
  { id: "dev-2006", name: "Kolkata-Foxtrot", lat: 22.5726, lng: 88.3639 },
  { id: "dev-2007", name: "Pune-Golf", lat: 18.5204, lng: 73.8567 },
  { id: "dev-2008", name: "Ahmedabad-Hotel", lat: 23.0225, lng: 72.5714 },
  { id: "dev-2009", name: "Jaipur-India", lat: 26.9124, lng: 75.7873 },
  { id: "dev-2010", name: "Lucknow-Juliet", lat: 26.8467, lng: 80.9462 },
]

export async function GET() {
  // Simulate subtle drift + status/latency + richer telemetry
  const now = Date.now()
  const networks = ["LTE", "5G", "LoRaWAN"] as const

  const devices = baseDevices.map((d) => {
    const jitterLat = d.lat + rand(-0.12, 0.12)
    const jitterLng = d.lng + rand(-0.12, 0.12)
    const { lat, lng } = clampIndia(jitterLat, jitterLng)
    const online = Math.random() > 0.12
    const latencyMs = Math.round(online ? rand(20, 180) : 0)
    const batteryPct = Math.round(rand(35, 100))
    const uptimePct = Math.round(rand(92, 100))
    const rssi = Math.round(rand(-110, -60))
    const packetLoss = Math.round(rand(0, 5))
    const lastSeen = new Date(now - rand(10_000, 300_000)).toISOString()
    const firmware = `v1.${Math.floor(rand(2, 5))}.${Math.floor(rand(0, 10))}`
    const network = networks[Math.floor(rand(0, networks.length)) as 0 | 1 | 2]

    return {
      ...d,
      lat,
      lng,
      status: online ? "online" : "offline",
      latencyMs,
      batteryPct,
      uptimePct,
      rssi,
      packetLoss,
      lastSeen,
      firmware,
      network,
    }
  })

  return new Response(JSON.stringify({ devices }), {
    headers: { "content-type": "application/json" },
  })
}
