import { LeftSidebar } from "@/components/triton/left-sidebar"
import { TopNavbar } from "@/components/triton/top-navbar"
import { RightSidebar } from "@/components/triton/right-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AlertsPage() {
  return (
    <main className="min-h-dvh grid grid-rows-[auto_1fr]">
      <TopNavbar />
      <section className="grid grid-cols-1 lg:grid-cols-[280px_1fr_360px] gap-4 p-4">
        <aside className="order-2 lg:order-1">
          <LeftSidebar />
        </aside>
        <div className="order-1 lg:order-2 flex flex-col gap-4">
          <Card className="p-4 glow">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Alerts Center</h2>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary">
                  Filter
                </Button>
                <Button size="sm">Acknowledge All</Button>
              </div>
            </div>
            <div className="mt-3 grid gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-md border p-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Unit-{String(i + 1).padStart(2, "0")} • Man-Down</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      14:2{i} UTC • Sector {i + 3}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">
                      Details
                    </Button>
                    <Button size="sm" className="bg-destructive text-destructive-foreground hover:opacity-90">
                      Dispatch
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <aside className="order-3">
          <RightSidebar />
        </aside>
      </section>
    </main>
  )
}
