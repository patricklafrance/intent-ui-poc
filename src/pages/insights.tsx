import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import { Tabs, TabList, Tab, TabPanel, TabPanels } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const summaryMetrics = [
  {
    label: "Potential savings",
    value: "$4,962",
    sublabel: "$9,126.48 usage",
    change: "+12%",
    changeType: "positive" as const,
    description: "Estimated monthly savings",
  },
  {
    label: "Storage forecast",
    value: "24 TB",
    sublabel: "of 50 TB available",
    progress: 48,
    description: "Total storage used",
  },
  {
    label: "Recoverable seats",
    value: "7 seats",
    sublabel: "$1,043/yr recoverable",
    change: "-3",
    changeType: "positive" as const,
    description: "2 Inactive Personas",
  },
  {
    label: "Content freshness",
    value: "2 Inactive features",
    sublabel: "",
    description: "Features with no recent activity",
  },
]

const recommendations = [
  {
    title: "Reduce unused content storage",
    description: "Identify and remove unused content to free up storage space and reduce costs.",
    impact: "High",
    savings: "$1,847/yr",
    details: "Archive or delete large unused files across SharePoint sites",
    metric: "3.2 TB reclaimable",
  },
  {
    title: "Reallocate license management",
    description: "Review and reassign licenses from inactive users to optimize spending.",
    impact: "Medium",
    savings: "$2,180/yr",
    details: "7 licenses assigned to inactive users can be reassigned",
    metric: "7 reassignable licenses",
  },
  {
    title: "Deduplicate large unsaved files",
    description: "Identify duplicate files taking up unnecessary storage space.",
    impact: "Medium",
    savings: "$935/yr",
    details: "Remove or consolidate duplicated content across teams",
    metric: "1.1 TB duplicated",
  },
]

export function InsightsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <h1 className="text-2xl font-bold">Insights</h1>

      <Tabs defaultSelectedKey="optimization">
        <TabList>
          <Tab id="monitoring">Present Monitoring</Tab>
          <Tab id="optimization">Optimization Guide</Tab>
          <Tab id="sprawl">Content Sprawl</Tab>
          <Tab id="inactive">Inactive Content Results</Tab>
        </TabList>

        <TabPanels>
          {/* Present Monitoring */}
          <TabPanel id="monitoring">
            <div className="py-8 text-center text-muted-fg">
              <p>Monitoring data will appear here.</p>
            </div>
          </TabPanel>

          {/* Optimization Guide */}
          <TabPanel id="optimization">
            <div className="space-y-6 pt-6">
              {/* Summary metrics */}
              <div className="grid grid-cols-4 gap-4">
                {summaryMetrics.map((metric) => (
                  <Card key={metric.label}>
                    <CardContent className="pt-4 pb-4">
                      <p className="text-muted-fg text-xs font-medium mb-1">{metric.label}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold">{metric.value}</span>
                        {metric.change && (
                          <Badge intent={metric.changeType === "positive" ? "success" : "danger"}>
                            {metric.changeType === "positive" ? (
                              <ArrowTrendingUpIcon className="size-3" />
                            ) : (
                              <ArrowTrendingDownIcon className="size-3" />
                            )}
                            {metric.change}
                          </Badge>
                        )}
                      </div>
                      {metric.sublabel && (
                        <p className="text-muted-fg text-xs mt-1">{metric.sublabel}</p>
                      )}
                      {metric.progress !== undefined && (
                        <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${metric.progress}%` }}
                          />
                        </div>
                      )}
                      <p className="text-muted-fg text-xs mt-1">{metric.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recommendations */}
              <div className="grid grid-cols-3 gap-4">
                {recommendations.map((rec) => (
                  <Card key={rec.title} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-sm">{rec.title}</CardTitle>
                        <Badge
                          intent={rec.impact === "High" ? "danger" : "warning"}
                        >
                          {rec.impact}
                        </Badge>
                      </div>
                      <CardDescription>{rec.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-fg">Est. savings</span>
                          <span className="font-semibold text-success">{rec.savings}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-fg">Impact</span>
                          <span className="font-medium">{rec.metric}</span>
                        </div>
                        <p className="text-xs text-muted-fg border-t pt-3">{rec.details}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabPanel>

          {/* Content Sprawl */}
          <TabPanel id="sprawl">
            <div className="py-8 text-center text-muted-fg">
              <p>Content sprawl analysis will appear here.</p>
            </div>
          </TabPanel>

          {/* Inactive Content Results */}
          <TabPanel id="inactive">
            <div className="py-8 text-center text-muted-fg">
              <ExclamationTriangleIcon className="size-8 mx-auto mb-2 text-muted-fg/50" />
              <p>Inactive content results will appear here.</p>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
}
