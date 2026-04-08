import { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarNav, SidebarTrigger } from "@/components/ui/sidebar"
import { Avatar } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { AppSidebar } from "@/components/app-sidebar"
import { OverviewPage } from "@/pages/overview"
import { TenantInfoPage } from "@/pages/tenant-info"
import { InsightsPage } from "@/pages/insights"

const pageLabels: Record<string, string> = {
  overview: "Overview",
  "tenant-info": "Tenant info",
  insights: "Insights",
  reporting: "Reporting",
  "activity-log": "Activity log",
}

export function App() {
  const [currentPage, setCurrentPage] = useState("overview")

  return (
    <SidebarProvider>
      <AppSidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <SidebarInset>
        <SidebarNav isSticky>
          <SidebarTrigger />
          <Separator orientation="vertical" className="mx-2 h-4" />
          <span className="text-sm font-medium">{pageLabels[currentPage] ?? currentPage}</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-fg">Serg</span>
            <Avatar initials="S" size="sm" className="bg-primary text-primary-fg" />
          </div>
        </SidebarNav>
        <main className="flex-1 p-6">
          {currentPage === "overview" && <OverviewPage />}
          {currentPage === "tenant-info" && <TenantInfoPage />}
          {currentPage === "insights" && <InsightsPage />}
          {!["overview", "tenant-info", "insights"].includes(currentPage) && (
            <div className="flex items-center justify-center h-64 text-muted-fg">
              <p>{pageLabels[currentPage] ?? currentPage} page coming soon.</p>
            </div>
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
