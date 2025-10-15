"use client"

type ActivityItem = {
  id: string
  deviceId: string
  deviceName: string
  timestamp: string
  event: string
  severity: "low" | "medium" | "high"
}

export function ActivityTable({ activity }: { activity: ActivityItem[] }) {
  return (
    <div className="max-h-[480px] overflow-auto">
      <table className="w-full border-separate border-spacing-y-2">
        <thead>
          <tr className="text-left text-xs text-muted-foreground">
            <th className="px-2 py-1">Time</th>
            <th className="px-2 py-1">Device</th>
            <th className="px-2 py-1">Event</th>
            <th className="px-2 py-1">Severity</th>
          </tr>
        </thead>
        <tbody>
          {activity?.slice(0, 20).map((a) => (
            <tr key={a.id} className="rounded-md bg-card text-sm shadow-sm">
              <td className="px-2 py-2 text-xs text-muted-foreground">{new Date(a.timestamp).toLocaleString()}</td>
              <td className="px-2 py-2">{a.deviceName}</td>
              <td className="px-2 py-2">{a.event}</td>
              <td className="px-2 py-2">
                <span
                  className={
                    a.severity === "high"
                      ? "rounded-sm bg-destructive/10 px-2 py-1 text-destructive"
                      : a.severity === "medium"
                        ? "rounded-sm bg-primary/10 px-2 py-1 text-primary"
                        : "rounded-sm bg-muted px-2 py-1 text-foreground"
                  }
                >
                  {a.severity}
                </span>
              </td>
            </tr>
          ))}
          {(!activity || activity.length === 0) && (
            <tr>
              <td colSpan={4} className="px-2 py-4 text-center text-sm text-muted-foreground">
                No recent activity.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
