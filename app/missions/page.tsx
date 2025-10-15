import { LeftSidebar } from "@/components/triton/left-sidebar"
import { TopNavbar } from "@/components/triton/top-navbar"
import { RightSidebar } from "@/components/triton/right-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function MissionsPage() {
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
              <h2 className="text-base font-semibold">Missions</h2>
              <Button size="sm">Create Mission</Button>
            </div>
            <div className="mt-3 grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-md border p-3">
                  <div className="text-sm font-medium">Sentinel-{i + 1}</div>
                  <div className="text-xs text-muted-foreground mt-1">Active • {12 + i} Units</div>
                  <div className="mt-2 flex gap-2">
                    <Button size="sm">Open</Button>
                    <Button variant="secondary" size="sm">
                      Archive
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
