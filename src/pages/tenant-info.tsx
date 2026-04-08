import { ShieldCheckIcon } from "@heroicons/react/20/solid"
import { ChevronRightIcon } from "@heroicons/react/24/outline"
import { Heading } from "@/components/ui/heading"
import { Text, TextLink } from "@/components/ui/text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Note } from "@/components/ui/note"
import { PieChart } from "@/components/ui/pie-chart"
import { BarChart } from "@/components/ui/bar-chart"
import { Link } from "@/components/ui/link"

const storageData = [
  { name: "SharePoint sites", value: 110.17, code: "sharepoint" },
  { name: "Protected data (for Teams)", value: 344.8, code: "teams" },
  { name: "Team's something else", value: 846.58, code: "other" },
]

const inventoryItems = [
  { value: "14", label: "SharePoint sites" },
  { value: "17", label: "Groups" },
  { value: "89", label: "Teams" },
  { value: "63", label: "Exchange accounts" },
]

const usersData = [
  { month: "Jan", active: 42, inactive: 8 },
  { month: "Feb", active: 38, inactive: 10 },
  { month: "Mar", active: 45, inactive: 6 },
  { month: "Apr", active: 35, inactive: 12 },
  { month: "May", active: 48, inactive: 5 },
  { month: "Jun", active: 40, inactive: 9 },
  { month: "Jul", active: 44, inactive: 7 },
]

const licensesData = [
  { month: "Jan", assigned: 3 },
  { month: "Feb", assigned: 3 },
  { month: "Mar", assigned: 4 },
  { month: "Apr", assigned: 3 },
  { month: "May", assigned: 4 },
  { month: "Jun", assigned: 4 },
  { month: "Jul", assigned: 3 },
  { month: "Aug", assigned: 4 },
]

export function TenantInfoPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Heading level={1}>Contoso</Heading>
          <ShieldCheckIcon className="size-5 text-muted-fg" />
        </div>
      </div>

      {/* Info Banner */}
      <Note intent="info">
        <Text className="text-info-subtle-fg">
          Centralized visibility into tenant usage and settings.{" "}
          A unified, read-only view across admin centers. Quickly review{" "}
          <TextLink href="#">security settings</TextLink>, and{" "}
          <TextLink href="#">lifecycle practices</TextLink>{" "}
          to get a picture of governance maturity.
        </Text>
      </Note>

      {/* High-level Inventory */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <Heading level={2}>High-level Inventory</Heading>
          <ShieldCheckIcon className="size-4 text-muted-fg" />
        </div>
        <Text>A snapshot of tenant size and makeup.</Text>
        <div className="mt-2">
          <Badge intent="primary">Content and storage</Badge>
          <span className="ml-2 text-sm text-muted-fg">1.01 GB</span>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid items-center gap-6 lg:grid-cols-3">
        {/* Left stats */}
        <div className="space-y-4">
          {inventoryItems.slice(0, 2).map((item) => (
            <div
              key={item.label}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-primary">{item.value}</span>
                <span className="text-sm text-muted-fg">{item.label}</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </div>
          ))}
        </div>

        {/* Center: Donut chart */}
        <div className="flex justify-center">
          <PieChart
            variant="donut"
            showLabel
            label="1.01 GB"
            data={storageData}
            dataKey="value"
            config={{
              sharepoint: { label: "SharePoint sites", color: "chart-1" },
              teams: { label: "Protected data (for Teams)", color: "chart-2" },
              other: { label: "Team's something else", color: "chart-5" },
            }}
            containerHeight={220}
            tooltip
          />
        </div>

        {/* Right stats */}
        <div className="space-y-4">
          {inventoryItems.slice(2).map((item) => (
            <div
              key={item.label}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-primary">{item.value}</span>
                <span className="text-sm text-muted-fg">{item.label}</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </div>
          ))}
          <Text className="text-xs">1 TB default per user + 1 TB</Text>
        </div>
      </div>

      {/* Storage Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-chart-1" />
          <span className="text-xs text-muted-fg">110.17 SharePoint sites</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-chart-2" />
          <span className="text-xs text-muted-fg">344.8 MB Protected data (for Teams)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-chart-5" />
          <span className="text-xs text-muted-fg">846.58 MB Team's something else</span>
        </div>
      </div>

      {/* Users + Licenses */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Users */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Users</CardTitle>
                <Text className="text-xs">49 total · 498 accounts</Text>
              </div>
              <Link href="#" className="text-sm text-primary">View details</Link>
            </div>
          </CardHeader>
          <CardContent>
            <BarChart
              data={usersData}
              dataKey="month"
              config={{
                active: { label: "Active", color: "chart-4" },
                inactive: { label: "Inactive", color: "chart-1" },
              }}
              type="stacked"
              hideYAxis
              hideGridLines
              legend={false}
              containerHeight={180}
            />
          </CardContent>
        </Card>

        {/* Licenses */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Licenses</CardTitle>
                <Text className="text-xs">4 assigned</Text>
              </div>
              <Link href="#" className="text-sm text-primary">View report</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-sm font-medium">Microsoft 365 E5</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-3/4 rounded-full bg-primary" />
              </div>
            </div>
            <BarChart
              data={licensesData}
              dataKey="month"
              config={{
                assigned: { label: "Assigned", color: "chart-4" },
              }}
              hideYAxis
              hideGridLines
              legend={false}
              containerHeight={140}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
