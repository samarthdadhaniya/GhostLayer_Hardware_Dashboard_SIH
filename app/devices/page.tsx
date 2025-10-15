import { LeftSidebar } from "@/components/triton/left-sidebar"
import { TopNavbar } from "@/components/triton/top-navbar"
import { RightSidebar } from "@/components/triton/right-sidebar"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function DevicesPage() {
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
              <h2 className="text-base font-semibold">Devices</h2>
              <Button size="sm">Add Device</Button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Battery</TableHead>
                    <TableHead>RSSI</TableHead>
                    <TableHead>Firmware</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from({ length: 8 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>Unit-{String(i + 1).padStart(2, "0")}</TableCell>
                      <TableCell>{i % 3 === 0 ? "Offline" : "Online"}</TableCell>
                      <TableCell>{40 + ((i * 7) % 60)}%</TableCell>
                      <TableCell>{-90 + i * 3} dBm</TableCell>
                      <TableCell>
                        v1.{2 + (i % 2)}.{i}
                      </TableCell>
                      <TableCell className="space-x-2">
                        <Button size="sm">Details</Button>
                        <Button size="sm" variant="secondary">
                          Update
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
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
