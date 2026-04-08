import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { Text } from "@/components/ui/text"
import { Badge } from "@/components/ui/badge"
import { Link } from "@/components/ui/link"
import { AreaChart } from "@/components/ui/area-chart"
import { Separator } from "@/components/ui/separator"
import {
  GlobeAltIcon,
  UserGroupIcon,
  UsersIcon,
  Square3Stack3DIcon,
  CircleStackIcon,
  ShieldCheckIcon,
} from "@heroicons/react/20/solid"

const stats = [
  { label: "SharePoint sites", value: "42", icon: GlobeAltIcon },
  { label: "Groups", value: "100", icon: UserGroupIcon },
  { label: "Teams", value: "100", icon: UsersIcon },
  { label: "Dashboards", value: "60", icon: Square3Stack3DIcon },
  { label: "Active users", value: "500", icon: UsersIcon },
  { label: "Teams data", value: "117.74 MB", icon: CircleStackIcon },
]

const insights = [
  {
    id: 1,
    title: "243 private groups with EEEU access",
    badges: [
      { label: "Critical", intent: "danger" as const },
      { label: "Security", intent: "warning" as const },
    ],
  },
  {
    id: 2,
    title: "423 external access to orphaned workspaces",
    badges: [
      { label: "Low Priority", intent: "secondary" as const },
      { label: "Security", intent: "warning" as const },
    ],
  },
  {
    id: 3,
    title: "316 users with high amounts of direct permissions",
    badges: [
      { label: "Medium", intent: "warning" as const },
      { label: "Active permissions", intent: "secondary" as const },
    ],
  },
  {
    id: 4,
    title: "349 all workspaces with EEEU access",
    badges: [
      { label: "Low Priority", intent: "secondary" as const },
      { label: "Over-permission", intent: "secondary" as const },
    ],
  },
]

const trendData = [
  { date: "Oct 31, 2024", issues: 320 },
  { date: "Nov 15, 2024", issues: 310 },
  { date: "Dec 1, 2024", issues: 295 },
  { date: "Jan 14, 2025", issues: 280 },
  { date: "Jan 29, 2025", issues: 260 },
  { date: "Feb 27, 2025", issues: 243 },
]

export function OverviewPage() {
  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Heading level={1}>Contoso</Heading>
          <ShieldCheckIcon className="size-5 text-muted-fg" />
        </div>
        <Text>A complete picture of your Microsoft 365 governance</Text>
      </div>

      {/* Discover your tenant */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Heading level={2}>Discover your tenant</Heading>
            <Text>
              View detailed information about your organization's configuration, users, and
              governance settings.
            </Text>
          </div>
          <Link href="#" className="shrink-0 text-sm text-primary">
            View tenant info
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex flex-col items-center gap-1 py-4 text-center">
                <span className="text-2xl font-bold">{stat.value}</span>
                <span className="text-xs text-muted-fg">{stat.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Governance Insights */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <Heading level={2}>Governance Insights</Heading>
          <Link href="#" className="text-sm text-primary">
            View all insights
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Insights list */}
          <div className="space-y-3">
            {insights.map((insight) => (
              <Card key={insight.id} className="cursor-pointer transition-colors hover:bg-muted/50">
                <CardContent className="flex items-start gap-3 py-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {insight.badges.map((badge) => (
                        <Badge key={badge.label} intent={badge.intent}>
                          {badge.label}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm font-medium">{insight.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Insight detail panel */}
          <Card>
            <CardHeader>
              <CardTitle>Private groups with EEEU access</CardTitle>
              <Text>
                This insight highlights the issue of private groups with EEEU access. It indicates
                potential risks and areas for improvement within the organization. Addressing this
                insight can help enhance security, compliance, and overall efficiency.
              </Text>
            </CardHeader>
            <Separator />
            <CardContent className="space-y-4">
              <Heading level={4}>Insight trend</Heading>
              <AreaChart
                containerHeight={192}
                data={trendData}
                dataKey="date"
                config={{
                  issues: {
                    label: "Issues",
                    color: "var(--color-primary)",
                  },
                }}
                legend={false}
                hideYAxis
              />
              <div className="flex justify-end">
                <Link href="#" className="text-sm text-primary">
                  See all details
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
