import { useState } from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarSection,
  SidebarItem,
  SidebarLabel,
  SidebarInset,
  SidebarSeparator,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  HomeIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  ArchiveBoxIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/20/solid"
import { OverviewPage } from "@/pages/overview"
import { TenantInfoPage } from "@/pages/tenant-info"
import { InsightsPage } from "@/pages/insights"

type Page = "overview" | "tenant-info" | "insights" | "reporting" | "activity-log"

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>("overview")

  return (
    <SidebarProvider>
      <Sidebar collapsible="dock">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <BuildingOfficeIcon className="size-4 text-primary-fg" />
            </div>
            <span className="font-semibold text-sm">ShareGate Protect</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarSection>
            <SidebarItem
              isCurrent={currentPage === "overview"}
              onPress={() => setCurrentPage("overview")}
              tooltip="Overview"
            >
              <HomeIcon />
              <SidebarLabel>Overview</SidebarLabel>
            </SidebarItem>
            <SidebarItem
              isCurrent={currentPage === "tenant-info"}
              onPress={() => setCurrentPage("tenant-info")}
              tooltip="Tenant info"
            >
              <BuildingOfficeIcon />
              <SidebarLabel>Tenant info</SidebarLabel>
            </SidebarItem>
            <SidebarItem
              isCurrent={currentPage === "insights"}
              onPress={() => setCurrentPage("insights")}
              tooltip="Insights"
            >
              <LightBulbIcon />
              <SidebarLabel>Insights</SidebarLabel>
            </SidebarItem>
            <SidebarItem
              isCurrent={currentPage === "reporting"}
              onPress={() => setCurrentPage("reporting")}
              tooltip="Reporting"
            >
              <ChartBarIcon />
              <SidebarLabel>Reporting</SidebarLabel>
            </SidebarItem>
            <SidebarItem
              isCurrent={currentPage === "activity-log"}
              onPress={() => setCurrentPage("activity-log")}
              tooltip="Activity log"
            >
              <ClipboardDocumentListIcon />
              <SidebarLabel>Activity log</SidebarLabel>
            </SidebarItem>
          </SidebarSection>
          <SidebarSeparator />
          <SidebarSection>
            <SidebarItem tooltip="Archives (legacy)">
              <ArchiveBoxIcon />
              <SidebarLabel>Archives (legacy)</SidebarLabel>
            </SidebarItem>
          </SidebarSection>
        </SidebarContent>
        <SidebarFooter>
          <SidebarItem tooltip="Feedback">
            <ChatBubbleLeftRightIcon />
            <SidebarLabel>Feedback</SidebarLabel>
          </SidebarItem>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex-1 overflow-auto">
          {currentPage === "overview" && <OverviewPage />}
          {currentPage === "tenant-info" && <TenantInfoPage />}
          {currentPage === "insights" && <InsightsPage />}
          {currentPage === "reporting" && (
            <div className="flex items-center justify-center p-12">
              <span className="text-muted-fg">Reporting page — coming soon</span>
            </div>
          )}
          {currentPage === "activity-log" && (
            <div className="flex items-center justify-center p-12">
              <span className="text-muted-fg">Activity log page — coming soon</span>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
