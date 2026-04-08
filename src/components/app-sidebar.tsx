import {
  HomeIcon,
  InformationCircleIcon,
  LightBulbIcon,
  ChartBarIcon,
  ClockIcon,
  ArchiveBoxIcon,
  ChatBubbleLeftIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSectionGroup,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const navItems = [
  { id: "overview", label: "Overview", icon: HomeIcon },
  { id: "tenant-info", label: "Tenant info", icon: InformationCircleIcon },
  { id: "insights", label: "Insights", icon: LightBulbIcon },
  { id: "reporting", label: "Reporting", icon: ChartBarIcon },
  { id: "activity-log", label: "Activity log", icon: ClockIcon },
]

const bottomItems = [
  { id: "archives", label: "Archives (legacy)", icon: ArchiveBoxIcon },
  { id: "feedback", label: "Feedback", icon: ChatBubbleLeftIcon },
]

interface AppSidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function AppSidebar({ currentPage, onNavigate }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2">
          <ShieldCheckIcon className="size-6 text-primary" />
          <span className="font-semibold text-sm">ShareGate Protect</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarSectionGroup>
          <SidebarSection>
            {navItems.map((item) => (
              <SidebarItem
                key={item.id}
                isCurrent={currentPage === item.id}
                tooltip={item.label}
                onPress={() => onNavigate(item.id)}
              >
                <item.icon data-slot="icon" />
                <SidebarLabel>{item.label}</SidebarLabel>
              </SidebarItem>
            ))}
          </SidebarSection>
        </SidebarSectionGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarSectionGroup>
          <SidebarSection>
            {bottomItems.map((item) => (
              <SidebarItem
                key={item.id}
                tooltip={item.label}
                onPress={() => onNavigate(item.id)}
              >
                <item.icon data-slot="icon" />
                <SidebarLabel>{item.label}</SidebarLabel>
              </SidebarItem>
            ))}
          </SidebarSection>
        </SidebarSectionGroup>
      </SidebarFooter>
    </Sidebar>
  )
}
