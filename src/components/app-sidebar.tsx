import {
  HomeIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  ArchiveBoxIcon,
  ChatBubbleLeftEllipsisIcon,
} from "@heroicons/react/24/outline"
import { ShieldCheckIcon } from "@heroicons/react/20/solid"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const navItems = [
  { id: "overview", label: "Overview", icon: HomeIcon },
  { id: "tenant-info", label: "Tenant info", icon: BuildingOfficeIcon },
  { id: "insights", label: "Insights", icon: LightBulbIcon },
  { id: "reporting", label: "Reporting", icon: ChartBarIcon },
  { id: "activity-log", label: "Activity log", icon: ClipboardDocumentListIcon },
] as const

interface AppSidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function AppSidebar({ currentPage, onNavigate }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2">
          <ShieldCheckIcon className="size-5 text-primary" />
          <span className="font-semibold text-sm">ShareGate Protect</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarSection>
          {navItems.map((item) => (
            <SidebarItem
              key={item.id}
              isCurrent={currentPage === item.id}
              tooltip={item.label}
              onPress={() => onNavigate(item.id)}
            >
              <item.icon />
              <SidebarLabel>{item.label}</SidebarLabel>
            </SidebarItem>
          ))}
        </SidebarSection>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <div className="flex w-full flex-col gap-1">
          <button
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-fg hover:bg-sidebar-accent hover:text-sidebar-accent-fg"
            type="button"
          >
            <ArchiveBoxIcon className="size-4 text-muted-fg" />
            Archives (legacy)
          </button>
          <button
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-fg hover:bg-sidebar-accent hover:text-sidebar-accent-fg"
            type="button"
          >
            <ChatBubbleLeftEllipsisIcon className="size-4 text-muted-fg" />
            Feedback
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
