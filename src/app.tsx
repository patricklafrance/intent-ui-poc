import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { OverviewPage } from "@/pages/overview"
import { TenantInfoPage } from "@/pages/tenant-info"
import { InsightsPage } from "@/pages/insights"

const pages: Record<string, React.ComponentType> = {
  overview: OverviewPage,
  "tenant-info": TenantInfoPage,
  insights: InsightsPage,
}

export function App() {
  const [currentPage, setCurrentPage] = useState("overview")
  const PageComponent = pages[currentPage] ?? OverviewPage

  return (
    <AppLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      <PageComponent />
    </AppLayout>
  )
}
