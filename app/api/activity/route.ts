export const dynamic = "force-dynamic"

const events = [
  "Telemetry uplink received",
  "Firmware integrity verified",
  "Location update",
  "Sensor out-of-range",
  "Connection restored",
  "Connection lost",
  "OTA scheduled",
  "Security handshake renewed",
] as const

function pick<T>(arr: readonly T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function nowMinus(minutes: number) {
  return new Date(Date.now() - minutes * 60_000).toISOString()
}

const deviceNames = [
  "Triton-Alpha",
  "Triton-Bravo",
  "Triton-Charlie",
  "Triton-Delta",
  "Triton-Echo",
  "Triton-Foxtrot",
  "Triton-Golf",
  "Triton-Hotel",
]

export async function GET() {
  const activity = Array.from({ length: 24 }).map((_, i) => {
    const name = pick(deviceNames)
    const sev = Math.random() > 0.85 ? "high" : Math.random() > 0.6 ? "medium" : "low"
    return {
      id: `act-${Date.now()}-${i}`,
      deviceId: `id-${i}`,
      deviceName: name,
      timestamp: nowMinus(i * 7 + Math.floor(Math.random() * 5)),
      event: pick(events),
      severity: sev as "low" | "medium" | "high",
    }
  })

  return new Response(JSON.stringify({ activity }), {
    headers: { "content-type": "application/json" },
  })
}
