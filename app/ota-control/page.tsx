import { LeftSidebar } from "@/components/triton/left-sidebar"
import { TopNavbar } from "@/components/triton/top-navbar"
import { RightSidebar } from "@/components/triton/right-sidebar"
import { SecondaryPanels } from "@/components/triton/secondary-panels"

export default function OtaControlPage() {
  return (
    <main className="min-h-dvh grid grid-rows-[auto_1fr]">
      <TopNavbar />
      <section className="grid grid-cols-1 lg:grid-cols-[280px_1fr_360px] gap-4 p-4">
        <aside className="order-2 lg:order-1">
          <LeftSidebar />
        </aside>
        <div className="order-1 lg:order-2 flex flex-col gap-4">
          {/* reuse settings/controls from SecondaryPanels */}
          <SecondaryPanels />
        </div>
        <aside className="order-3">
          <RightSidebar />
        </aside>
      </section>
    </main>
  )
}
