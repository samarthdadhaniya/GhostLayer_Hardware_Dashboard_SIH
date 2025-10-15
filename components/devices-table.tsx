"use client"

type Device = {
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
}

export default function DevicesTable({ devices }: { devices: Device[] }) {
  return (
    <div className="max-h-[420px] overflow-auto border rounded-md">
      <table className="w-full text-sm">
        <thead className="bg-secondary/50 text-xs text-muted-foreground">
          <tr>
            <th className="px-2 py-2 text-left">Device</th>
            <th className="px-2 py-2 text-left">Status</th>
            <th className="px-2 py-2 text-left">Latency</th>
            <th className="px-2 py-2 text-left">Battery</th>
            <th className="px-2 py-2 text-left">Uptime</th>
            <th className="px-2 py-2 text-left">Network</th>
            <th className="px-2 py-2 text-left">RSSI</th>
            <th className="px-2 py-2 text-left">Pkt Loss</th>
            <th className="px-2 py-2 text-left">Last Seen</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((d) => (
            <tr key={d.id} className="border-b last:border-b-0">
              <td className="px-2 py-2">{d.name}</td>
              <td className="px-2 py-2">
                <span
                  className={
                    d.status === "online"
                      ? "rounded-sm bg-primary/10 px-2 py-1 text-primary"
                      : "rounded-sm bg-muted px-2 py-1 text-foreground"
                  }
                >
                  {d.status}
                </span>
              </td>
              <td className="px-2 py-2">{d.latencyMs} ms</td>
              <td className="px-2 py-2">{d.batteryPct ?? "—"}%</td>
              <td className="px-2 py-2">{d.uptimePct ?? "—"}%</td>
              <td className="px-2 py-2">{d.network ?? "—"}</td>
              <td className="px-2 py-2">{d.rssi != null ? `${d.rssi} dBm` : "—"}</td>
              <td className="px-2 py-2">{d.packetLoss != null ? `${d.packetLoss}%` : "—"}</td>
              <td className="px-2 py-2 text-xs text-muted-foreground">
                {d.lastSeen ? new Date(d.lastSeen).toLocaleString() : "—"}
              </td>
            </tr>
          ))}
          {devices.length === 0 && (
            <tr>
              <td colSpan={9} className="px-2 py-6 text-center text-muted-foreground">
                No devices available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
