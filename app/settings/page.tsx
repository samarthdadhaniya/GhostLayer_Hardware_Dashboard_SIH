import { LeftSidebar } from "@/components/triton/left-sidebar"
import { TopNavbar } from "@/components/triton/top-navbar"
import { RightSidebar } from "@/components/triton/right-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  return (
    <main className="min-h-dvh grid grid-rows-[auto_1fr]">
      <TopNavbar />
      <section className="grid grid-cols-1 lg:grid-cols-[280px_1fr_360px] gap-4 p-4">
        <aside className="order-2 lg:order-1">
          <LeftSidebar />
        </aside>
        <div className="order-1 lg:order-2 flex flex-col gap-4">
          <Card className="p-4 glow">
            <h2 className="text-base font-semibold">Organization Settings</h2>
            <div className="mt-4 grid gap-4 max-w-xl">
              <div className="grid gap-2">
                <Label htmlFor="org">Organization Name</Label>
                <Input id="org" placeholder="Acme Systems" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Support Email</Label>
                <Input id="email" type="email" placeholder="support@acme.com" />
              </div>
              <div className="flex gap-2">
                <Button>Save Changes</Button>
                <Button variant="secondary">Cancel</Button>
              </div>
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
