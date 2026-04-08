import {
  ArrowTrendingDownIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline"
import { Heading } from "@/components/ui/heading"
import { Text } from "@/components/ui/text"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs"
import { Link } from "@/components/ui/link"

const summaryCards = [
  {
    label: "Estimated savings",
    value: "$4,962",
    badge: { text: "+1 new", intent: "success" as const },
    sublabel: "$4,974.62 yearly",
    detail: "3 Active Recommendations",
  },
  {
    label: "Storage recovered",
    value: "24 TB",
    badge: { text: "11 removed", intent: "warning" as const },
    sublabel: "14 Monthly Subscriptions",
    detail: "3 Active Recommendations",
  },
  {
    label: "Optimized seats",
    value: "7 Seats",
    badge: null,
    sublabel: "14 Monthly Subscriptions",
    detail: "3 Active Recommendations",
  },
  {
    label: "Feature Compliance",
    value: "2 Inactive features",
    badge: null,
    sublabel: "Features still on but not in active use.",
    detail: null,
  },
]

const actionCards = [
  {
    title: "Reduce unused content storage",
    description: "Identify and remove unused content to free up storage space and reduce costs.",
    severity: "high" as const,
    savings: "Est. savings",
    savingsValue: "$3,647/yr",
    impact: "Impact",
    impactValue: "3.2 TB recoverable",
    linkText: "Review or delete large content files in your SharePoint sites.",
  },
  {
    title: "Redistribute license management",
    description: "Review and reassign licenses from inactive users to optimize spending.",
    severity: "medium" as const,
    savings: "Est. savings",
    savingsValue: "$2.98/mo",
    impact: "Impact",
    impactValue: "7 reassignable licenses",
    linkText: "7 licenses to validate. 5 licenses to auto-consolidate.",
  },
  {
    title: "Deactivate large unused files",
    description: "Identify duplicate files taking up unnecessary storage space.",
    severity: "low" as const,
    savings: "Est. savings",
    savingsValue: "$691/yr",
    impact: "Impact",
    impactValue: "1.1 TB duplicate data",
    linkText: "Redundant or invalidated archive contents to be re-mixed.",
  },
]

function SeverityBadge({ severity }: { severity: "high" | "medium" | "low" }) {
  const intentMap = {
    high: "danger",
    medium: "warning",
    low: "success",
  } as const

  return (
    <Badge intent={intentMap[severity]}>
      {severity.charAt(0).toUpperCase() + severity.slice(1)}
    </Badge>
  )
}

export function InsightsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Heading level={1}>Insights</Heading>

      {/* Tabs */}
      <Tabs defaultSelectedKey="optimization">
        <TabList>
          <Tab id="monitoring">Threat Monitoring</Tab>
          <Tab id="optimization">Optimization Guide</Tab>
          <Tab id="scans">Content Scans</Tab>
          <Tab id="inactive">Inactive Content Results</Tab>
        </TabList>

        <TabPanel id="optimization">
          <div className="mt-6 space-y-8">
            {/* Summary Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {summaryCards.map((card) => (
                <Card key={card.label}>
                  <CardContent className="space-y-2 py-4">
                    <Text className="text-xs font-medium uppercase tracking-wide">{card.label}</Text>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold text-fg">{card.value}</p>
                      {card.badge && (
                        <Badge intent={card.badge.intent}>{card.badge.text}</Badge>
                      )}
                    </div>
                    <Text className="text-xs">{card.sublabel}</Text>
                    {card.detail && (
                      <Text className="text-xs">{card.detail}</Text>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Action Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {actionCards.map((card) => (
                <Card key={card.title}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-sm">{card.title}</CardTitle>
                      <SeverityBadge severity={card.severity} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Text className="text-xs">{card.description}</Text>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Text className="text-xs">{card.savings}</Text>
                        <p className="text-lg font-semibold text-success">{card.savingsValue}</p>
                      </div>
                      <div>
                        <Text className="text-xs">{card.impact}</Text>
                        <p className="text-sm font-medium text-fg">{card.impactValue}</p>
                      </div>
                    </div>
                    <Text className="text-xs">{card.linkText}</Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabPanel>

        <TabPanel id="monitoring">
          <div className="mt-6">
            <Text>Threat monitoring content will appear here.</Text>
          </div>
        </TabPanel>

        <TabPanel id="scans">
          <div className="mt-6">
            <Text>Content scan results will appear here.</Text>
          </div>
        </TabPanel>

        <TabPanel id="inactive">
          <div className="mt-6">
            <Text>Inactive content results will appear here.</Text>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  )
}
