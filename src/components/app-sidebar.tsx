import {
  ChartBarIcon,
  CircleStackIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  EllipsisHorizontalIcon,
  FolderIcon,
  HomeIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  UsersIcon,
} from "@heroicons/react/24/outline"
import { Avatar } from "@/components/ui/avatar"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarRail,
  SidebarSection,
  SidebarSectionGroup,
} from "@/components/ui/sidebar"

const navMain = [
  { title: "Dashboard", icon: HomeIcon, href: "#", isCurrent: true },
  { title: "Lifecycle", icon: ArrowPathIcon, href: "#" },
  { title: "Analytics", icon: ChartBarIcon, href: "#" },
  { title: "Projects", icon: FolderIcon, href: "#" },
  { title: "Team", icon: UsersIcon, href: "#" },
]

const navDocuments = [
  { title: "Data Library", icon: CircleStackIcon, href: "#" },
  { title: "Reports", icon: DocumentTextIcon, href: "#" },
  { title: "Word Assistant", icon: DocumentTextIcon, href: "#" },
  { title: "More", icon: EllipsisHorizontalIcon, href: "#" },
]

const navSecondary = [
  { title: "Settings", icon: Cog6ToothIcon, href: "#" },
  { title: "Get Help", icon: QuestionMarkCircleIcon, href: "#" },
  { title: "Search", icon: MagnifyingGlassIcon, href: "#" },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="dock">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-fg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
            </svg>
          </div>
          <SidebarLabel className="text-sm font-semibold">Acme Inc.</SidebarLabel>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarSectionGroup>
          <SidebarSection label="Home">
            {navMain.map((item) => (
              <SidebarItem
                key={item.title}
                href={item.href}
                isCurrent={item.isCurrent}
                tooltip={item.title}
              >
                <item.icon data-slot="icon" />
                <SidebarLabel>{item.title}</SidebarLabel>
              </SidebarItem>
            ))}
          </SidebarSection>

          <SidebarSection label="Documents">
            {navDocuments.map((item) => (
              <SidebarItem key={item.title} href={item.href} tooltip={item.title}>
                <item.icon data-slot="icon" />
                <SidebarLabel>{item.title}</SidebarLabel>
              </SidebarItem>
            ))}
          </SidebarSection>
        </SidebarSectionGroup>

        <SidebarSectionGroup className="mt-auto">
          <SidebarSection>
            {navSecondary.map((item) => (
              <SidebarItem key={item.title} href={item.href} tooltip={item.title}>
                <item.icon data-slot="icon" />
                <SidebarLabel>{item.title}</SidebarLabel>
              </SidebarItem>
            ))}
          </SidebarSection>
        </SidebarSectionGroup>
      </SidebarContent>

      <SidebarFooter>
        <Menu>
          <MenuTrigger className="flex w-full items-center gap-2 rounded-lg p-2 text-left text-sm hover:bg-sidebar-accent">
            <Avatar
              size="sm"
              initials="CN"
              className="bg-primary/10 text-primary"
            />
            <SidebarLabel>
              <span className="block truncate font-medium">shadcn</span>
              <span className="block truncate text-xs text-muted-fg">m@example.com</span>
            </SidebarLabel>
          </MenuTrigger>
          <MenuContent placement="top start" className="min-w-56">
            <MenuItem href="#">Account</MenuItem>
            <MenuItem href="#">Billing</MenuItem>
            <MenuItem href="#">Notifications</MenuItem>
            <MenuSeparator />
            <MenuItem href="#">Log out</MenuItem>
          </MenuContent>
        </Menu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
