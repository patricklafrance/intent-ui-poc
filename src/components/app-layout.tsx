import { Avatar } from "@/components/ui/avatar"
import { SidebarInset, SidebarNav, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Breadcrumbs, BreadcrumbsItem } from "@/components/ui/breadcrumbs"
import { Separator } from "@/components/ui/separator"
import { AppSidebar } from "./app-sidebar"

const pageTitles: Record<string, string> = {
  overview: "Overview",
  "tenant-info": "Tenant info",
  insights: "Insights",
  reporting: "Reporting",
  "activity-log": "Activity log",
}

interface AppLayoutProps {
  currentPage: string
  onNavigate: (page: string) => void
  children: React.ReactNode
}

export function AppLayout({ currentPage, onNavigate, children }: AppLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar currentPage={currentPage} onNavigate={onNavigate} />
      <SidebarInset>
        <SidebarNav isSticky>
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mx-2 h-4" />
          <Breadcrumbs>
            <Breadcrumbs.Item>{pageTitles[currentPage] ?? "Overview"}</Breadcrumbs.Item>
          </Breadcrumbs>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-fg">Serg</span>
            <Avatar
              src="https://i.pravatar.cc/40?u=serg"
              alt="Serg"
              className="size-8"
            />
          </div>
        </SidebarNav>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
