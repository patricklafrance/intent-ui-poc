import { ShieldCheckIcon } from "@heroicons/react/20/solid"
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline"
import { Heading } from "@/components/ui/heading"
import { Text } from "@/components/ui/text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AreaChart } from "@/components/ui/area-chart"
import { Link } from "@/components/ui/link"

const discoveryStats = [
  { label: "SharePoint sites", value: "42" },
  { label: "Groups", value: "100" },
  { label: "Teams", value: "100" },
  { label: "Guests", value: "60" },
  { label: "Active users", value: "500" },
  { label: "Storage used", value: "117.14 MB" },
]

const governanceInsights = [
  {
    intent: "danger" as const,
    label: "Critical",
    text: "243 private groups with EELU access",
  },
  {
    intent: "warning" as const,
    label: "Low priority",
    text: "633 external access to orphaned workspaces",
  },
  {
    intent: "warning" as const,
    label: "High",
    text: "196 users with high amounts of direct permissions",
  },
  {
    intent: "secondary" as const,
    label: "Low priority",
    text: "145 all workspaces with EELU access",
  },
  {
    intent: "secondary" as const,
    label: "Low priority",
    text: "884 teams with no recent activity",
  },
]

const chartData = [
  { date: "Jul 15, 2024", groups: 243 },
  { date: "Aug 1, 2024", groups: 230 },
  { date: "Sep 1, 2024", groups: 210 },
  { date: "Oct 1, 2024", groups: 185 },
  { date: "Nov 15, 2024", groups: 160 },
  { date: "Dec 1, 2024", groups: 130 },
  { date: "Jan 1, 2025", groups: 100 },
  { date: "Jan 28, 2025", groups: 85 },
]

export function OverviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Heading level={1}>Contoso</Heading>
          <ShieldCheckIcon className="size-5 text-muted-fg" />
        </div>
        <Text>A complete picture of your Microsoft 365 governance</Text>
      </div>

      {/* Discover your tenant */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <Heading level={2}>Discover your tenant</Heading>
            <Text>View utilized stats about your organization's configuration, users, and governance settings.</Text>
          </div>
          <Link href="#" className="flex items-center gap-1 text-sm text-primary">
            View full report info
            <ArrowTopRightOnSquareIcon className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {discoveryStats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="py-4">
                <p className="text-3xl font-bold text-fg">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-fg">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Governance Insights + Chart */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Insights list */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <Heading level={2}>Governance Insights</Heading>
            <Link href="#" className="flex items-center gap-1 text-sm text-primary">
              View all insights
              <ArrowTopRightOnSquareIcon className="size-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {governanceInsights.map((insight, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <Badge intent={insight.intent}>{insight.label}</Badge>
                <Text className="text-fg">{insight.text}</Text>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Private groups with EELU access</CardTitle>
          </CardHeader>
          <CardContent>
            <Text className="mb-4">
              This insight highlights the issue of private groups with EELU access. It identifies potential risks you can fix immediately within the organization. Addressing this insight can help ensure security, compliance, and overall efficiency.
            </Text>
            <Text className="mb-2 font-medium text-fg">Insight trend</Text>
            <AreaChart
              data={chartData}
              dataKey="date"
              config={{
                groups: {
                  label: "Groups",
                  color: "chart-1",
                },
              }}
              hideYAxis
              legend={false}
              containerHeight={200}
            />
            <Link href="#" className="mt-4 flex items-center gap-1 text-sm text-primary">
              See all results
              <ArrowTopRightOnSquareIcon className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
