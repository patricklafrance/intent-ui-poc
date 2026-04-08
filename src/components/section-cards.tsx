import { ArrowTrendingDownIcon, ArrowTrendingUpIcon } from "@heroicons/react/24/outline"
import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardContent, CardHeader } from "@/components/ui/card"

const cards = [
  {
    title: "Total Revenue",
    value: "$1,250.00",
    change: "+12.5%",
    trend: "up" as const,
    description: "Trending up this month",
    footer: "Visitors for the last 6 months",
  },
  {
    title: "New Customers",
    value: "1,234",
    change: "-20%",
    trend: "down" as const,
    description: "Down 20% this period",
    footer: "Acquisition needs attention",
  },
  {
    title: "Active Accounts",
    value: "45,678",
    change: "+12.5%",
    trend: "up" as const,
    description: "Strong user retention",
    footer: "Engagement exceed targets",
  },
  {
    title: "Growth Rate",
    value: "4.5%",
    change: "+4.5%",
    trend: "up" as const,
    description: "Steady performance increase",
    footer: "Meets growth projections",
  },
]

export function SectionCards() {
  return (
    <div className="grid gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader>
            <div className="text-sm text-muted-fg">{card.title}</div>
            <CardAction>
              <Badge
                intent={card.trend === "up" ? "success" : "danger"}
                className="w-fit"
              >
                {card.trend === "up" ? (
                  <ArrowTrendingUpIcon data-slot="icon" />
                ) : (
                  <ArrowTrendingDownIcon data-slot="icon" />
                )}
                {card.change}
              </Badge>
            </CardAction>
            <div className="text-2xl font-bold tabular-nums">{card.value}</div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm">
              <span>{card.description}</span>
              {card.trend === "up" ? (
                <ArrowTrendingUpIcon className="size-4" />
              ) : (
                <ArrowTrendingDownIcon className="size-4" />
              )}
            </div>
            <p className="text-xs text-muted-fg">{card.footer}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
