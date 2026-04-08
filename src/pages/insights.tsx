import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { Text } from "@/components/ui/text"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs"
import { ProgressBar, ProgressBarTrack, ProgressBarHeader, ProgressBarValue } from "@/components/ui/progress-bar"
import { AreaChart } from "@/components/ui/area-chart"
import { Separator } from "@/components/ui/separator"
import {
  CurrencyDollarIcon,
  CircleStackIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
  FolderIcon,
} from "@heroicons/react/20/solid"

const storageForcastData = [
  { month: "Jan", storage: 18 },
  { month: "Feb", storage: 19 },
  { month: "Mar", storage: 20 },
  { month: "Apr", storage: 21 },
  { month: "May", storage: 22 },
  { month: "Jun", storage: 23 },
  { month: "Jul", storage: 24 },
  { month: "Aug", storage: 25 },
  { month: "Sep", storage: 26 },
]

const contentFreshnessData = [
  { month: "Jan", stale: 45, active: 55 },
  { month: "Feb", stale: 48, active: 52 },
  { month: "Mar", stale: 50, active: 50 },
  { month: "Apr", stale: 52, active: 48 },
  { month: "May", stale: 55, active: 45 },
  { month: "Jun", stale: 58, active: 42 },
]

export function InsightsPage() {
  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Header */}
      <Heading level={1}>Insights</Heading>

      {/* Tabs */}
      <Tabs>
        <TabList>
          <Tab id="prevent-oversharing">Prevent Oversharing</Tab>
          <Tab id="external-guest">External Guest</Tab>
          <Tab id="content-sprawl">Content Sprawl</Tab>
          <Tab id="anyone-explicit">Anyone / Explicit Results</Tab>
        </TabList>

        <TabPanel id="prevent-oversharing">
          <div className="mt-6 space-y-6">
            {/* Top summary cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Storage cost */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CurrencyDollarIcon className="size-4 text-muted-fg" />
                    <span className="text-sm text-muted-fg">Storage forecast</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">$4,962</span>
                    <span className="text-xs text-muted-fg">/yr</span>
                  </div>
                  <Text className="mt-1">$0.20/GB storage</Text>
                  <div className="mt-2 flex items-center gap-1">
                    <ArrowTrendingUpIcon className="size-3.5 text-danger" />
                    <span className="text-xs text-danger">+12% vs last quarter</span>
                  </div>
                </CardContent>
              </Card>

              {/* Storage forecast */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CircleStackIcon className="size-4 text-muted-fg" />
                    <span className="text-sm text-muted-fg">Storage forecast</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">26 TB</span>
                  </div>
                  <div className="mt-3">
                    <ProgressBar value={72} aria-label="Storage usage">
                      <ProgressBarHeader>
                        <span className="text-xs text-muted-fg">3 environments</span>
                        <ProgressBarValue />
                      </ProgressBarHeader>
                      <ProgressBarTrack />
                    </ProgressBar>
                  </div>
                </CardContent>
              </Card>

              {/* Seats */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <UserGroupIcon className="size-4 text-muted-fg" />
                    <span className="text-sm text-muted-fg">Seats</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">71</span>
                    <span className="text-xs text-muted-fg">seats</span>
                  </div>
                  <Text className="mt-1">6 Content features</Text>
                  <div className="mt-2 flex items-center gap-1">
                    <ArrowTrendingDownIcon className="size-3.5 text-success" />
                    <span className="text-xs text-success">-3% vs last quarter</span>
                  </div>
                </CardContent>
              </Card>

              {/* Content freshness */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <DocumentTextIcon className="size-4 text-muted-fg" />
                    <span className="text-sm text-muted-fg">Content freshness</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Badge intent="warning">
                      <ExclamationTriangleIcon />
                      Stale
                    </Badge>
                    <span className="text-sm text-muted-fg">58% stale content</span>
                  </div>
                  <Text className="mt-2">Review content that hasn't been updated recently</Text>
                </CardContent>
              </Card>
            </div>

            <Separator />

            {/* Detailed sections */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Storage trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Storage trend & forecast</CardTitle>
                  <Text>Monthly storage consumption over time</Text>
                </CardHeader>
                <CardContent>
                  <AreaChart
                    containerHeight={224}
                    data={storageForcastData}
                    dataKey="month"
                    config={{
                      storage: {
                        label: "Storage (TB)",
                        color: "var(--color-chart-1)",
                      },
                    }}
                    legend={false}
                  />
                </CardContent>
              </Card>

              {/* Content freshness chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Content freshness</CardTitle>
                  <Text>Active vs stale content ratio over time</Text>
                </CardHeader>
                <CardContent>
                  <AreaChart
                    containerHeight={224}
                    data={contentFreshnessData}
                    dataKey="month"
                    type="stacked"
                    config={{
                      active: {
                        label: "Active",
                        color: "var(--color-success)",
                      },
                      stale: {
                        label: "Stale",
                        color: "var(--color-warning)",
                      },
                    }}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Quick actions */}
            <section className="space-y-4">
              <Heading level={3}>Recommendations</Heading>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-start gap-3 py-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-danger-subtle">
                      <ExclamationTriangleIcon className="size-5 text-danger-subtle-fg" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Reduce oversharing risks</p>
                      <Text>Review and restrict access to 243 private groups with broad access</Text>
                    </div>
                  </CardContent>
                </Card>
                <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-start gap-3 py-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-warning-subtle">
                      <FolderIcon className="size-5 text-warning-subtle-fg" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Clean up large unused files</p>
                      <Text>Archive or delete large files that haven't been accessed in 90+ days</Text>
                    </div>
                  </CardContent>
                </Card>
                <Card className="cursor-pointer transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-start gap-3 py-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-info-subtle">
                      <UserGroupIcon className="size-5 text-info-subtle-fg" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Optimize seat allocation</p>
                      <Text>3 seats have been inactive for more than 60 days</Text>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        </TabPanel>

        <TabPanel id="external-guest">
          <div className="mt-6 flex items-center justify-center py-12">
            <span className="text-muted-fg">External Guest insights — coming soon</span>
          </div>
        </TabPanel>

        <TabPanel id="content-sprawl">
          <div className="mt-6 flex items-center justify-center py-12">
            <span className="text-muted-fg">Content Sprawl insights — coming soon</span>
          </div>
        </TabPanel>

        <TabPanel id="anyone-explicit">
          <div className="mt-6 flex items-center justify-center py-12">
            <span className="text-muted-fg">Anyone / Explicit Results insights — coming soon</span>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  )
}
