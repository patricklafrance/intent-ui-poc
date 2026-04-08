import { ShieldCheckIcon, ArrowRightIcon } from "@heroicons/react/24/outline"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AreaChart } from "@/components/ui/area-chart"
import type { ChartConfig } from "@/components/ui/chart"

const stats = [
  { label: "SharePoint sites", value: "42", icon: "🌐" },
  { label: "Groups", value: "100", icon: "👥" },
  { label: "Teams", value: "100", icon: "💬" },
  { label: "Dashboards", value: "60", icon: "📊" },
  { label: "Active users", value: "500", icon: "👤" },
  { label: "Teams data", value: "117.14 MB", icon: "💾" },
]

type Severity = "critical" | "high" | "medium" | "low"

interface Insight {
  id: string
  title: string
  severity: Severity
  label: string
  description: string
}

const insights: Insight[] = [
  {
    id: "1",
    title: "243 private groups with EELU access",
    severity: "critical",
    label: "Critical",
    description:
      "This insight highlights the issue of private groups with EELU access. It indicates potential risks and areas for improvement within the organization. Addressing this insight can help enhance security, compliance, and overall efficiency.",
  },
  {
    id: "2",
    title: "423 external access to orphaned workspaces",
    severity: "low",
    label: "Low priority",
    description:
      "External users have access to orphaned workspaces that no longer have active owners. This may pose a security risk.",
  },
  {
    id: "3",
    title: "316 users with high amounts of direct permissions",
    severity: "high",
    label: "High",
    description:
      "A significant number of users have excessive direct permissions, which may indicate over-provisioning.",
  },
  {
    id: "4",
    title: "245 all workspaces with EELU access",
    severity: "low",
    label: "Low priority",
    description:
      "All workspaces with EELU access should be reviewed periodically to ensure compliance.",
  },
  {
    id: "5",
    title: "189 teams with no recent activity",
    severity: "low",
    label: "Low priority",
    description:
      "Teams with no recent activity may be candidates for archival or cleanup.",
  },
]

const severityBadgeIntent: Record<Severity, "danger" | "warning" | "info" | "success"> = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "success",
}

const trendData = [
  { date: "Oct 15, 2024", count: 350 },
  { date: "Nov 15, 2024", count: 320 },
  { date: "Dec 15, 2024", count: 290 },
  { date: "Jan 14, 2025", count: 270 },
  { date: "Jan 26, 2025", count: 255 },
  { date: "Feb 27, 2025", count: 243 },
]

const trendConfig: ChartConfig = {
  count: {
    label: "Groups affected",
    color: "#4f46e5",
  },
}

export function OverviewPage() {
  const [selectedInsight, setSelectedInsight] = useState<Insight>(insights[0])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Contoso</h1>
          <ShieldCheckIcon className="size-5 text-muted-fg" />
        </div>
        <p className="text-muted-fg text-sm">
          A complete picture of your Microsoft 365 governance
        </p>
      </div>

      {/* Discover your tenant */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Discover your tenant</h2>
            <p className="text-muted-fg text-sm">
              View detailed information about your organization's configuration, users, and governance settings.
            </p>
          </div>
          <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
            View tenant info
            <ArrowRightIcon className="size-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="pt-4 pb-3">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-muted-fg text-xs mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Governance Insights */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Governance Insights</h2>
          <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
            View all insights
            <ArrowRightIcon className="size-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {/* Insights list */}
          <div className="space-y-2">
            {insights.map((insight) => (
              <button
                key={insight.id}
                onClick={() => setSelectedInsight(insight)}
                className={`w-full text-left rounded-lg border p-3 flex items-center gap-3 transition-colors ${
                  selectedInsight.id === insight.id
                    ? "border-primary bg-primary-subtle/30"
                    : "hover:bg-muted/50"
                }`}
              >
                <Badge intent={severityBadgeIntent[insight.severity]}>
                  {insight.label}
                </Badge>
                <span className="text-sm font-medium truncate">{insight.title}</span>
              </button>
            ))}
          </div>

          {/* Insight detail */}
          <Card>
            <CardHeader>
              <CardTitle>{selectedInsight.title.replace(/^\d+\s/, "").replace(/^private groups/, "Private groups")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-fg text-sm">{selectedInsight.description}</p>
              <div>
                <h4 className="text-sm font-medium mb-3">Insight trend</h4>
                <AreaChart
                  data={trendData}
                  dataKey="date"
                  config={trendConfig}
                  containerHeight={200}
                  legend={false}
                  hideYAxis
                  fillType="solid"
                />
              </div>
              <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                See all details
                <ArrowRightIcon className="size-3.5" />
              </button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
