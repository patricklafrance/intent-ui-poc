import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { Text, TextLink } from "@/components/ui/text"
import { Note } from "@/components/ui/note"
import { Link } from "@/components/ui/link"
import { Badge } from "@/components/ui/badge"
import { PieChart } from "@/components/ui/pie-chart"
import { BarList } from "@/components/ui/bar-list"
import { Separator } from "@/components/ui/separator"
import {
  ShieldCheckIcon,
  GlobeAltIcon,
  UserGroupIcon,
  UsersIcon,
  UserIcon,
  ChevronRightIcon,
  CircleStackIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid"

const storageData = [
  { name: "SharePoint sites", value: 110.17, code: "sharepoint" },
  { name: "Protected data (for Teams)", value: 346.6, code: "protected" },
  { name: "Team's subscription data", value: 845.58, code: "subscription" },
]

const usersData = [
  { name: "Microsoft 365 E5", value: 82 },
  { name: "Microsoft 365 E3", value: 45 },
  { name: "Microsoft 365 F1", value: 23 },
]

const licensesData = [
  { name: "Microsoft 365 E5", value: 100 },
  { name: "Microsoft 365 E3", value: 75 },
  { name: "Microsoft 365 F1", value: 30 },
]

const inventoryItems = [
  {
    label: "SharePoint sites",
    count: 14,
    icon: GlobeAltIcon,
  },
  {
    label: "Groups",
    count: 17,
    icon: UserGroupIcon,
  },
  {
    label: "Teams",
    count: 89,
    icon: UsersIcon,
  },
  {
    label: "Accounts",
    count: 63,
    icon: UserIcon,
    note: "1 % default per user",
  },
]

export function TenantInfoPage() {
  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Heading level={1}>Contoso</Heading>
          <ShieldCheckIcon className="size-5 text-muted-fg" />
        </div>
      </div>

      {/* Info banner */}
      <Note intent="info">
        <div>
          <p className="font-medium">Centralized visibility into tenant usage and settings</p>
          <Text>
            A unified, read-only view across admin centers. Quickly review{" "}
            <TextLink href="#">security settings</TextLink> and{" "}
            <TextLink href="#">lifecycle practices</TextLink> to get a picture of governance
            maturity.
          </Text>
        </div>
      </Note>

      {/* High-level inventory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Heading level={2}>High-level inventory</Heading>
          <InformationCircleIcon className="size-4 text-muted-fg" />
        </div>
        <Text>A snapshot of tenant size and makeup.</Text>

        {/* Content and storage */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Heading level={3}>Content and storage</Heading>
            <Badge intent="secondary">
              <CircleStackIcon />
              1.83 GB
            </Badge>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            {/* Left: Inventory cards + pie chart */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {inventoryItems.map((item) => (
                  <Card key={item.label} className="cursor-pointer transition-colors hover:bg-muted/50">
                    <CardContent className="flex items-center justify-between py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary-subtle">
                          <item.icon className="size-5 text-primary-subtle-fg" />
                        </div>
                        <div>
                          <span className="text-xl font-bold">{item.count}</span>
                          <p className="text-xs text-muted-fg">{item.label}</p>
                        </div>
                      </div>
                      <ChevronRightIcon className="size-4 text-muted-fg" />
                    </CardContent>
                  </Card>
                ))}
              </div>
              {inventoryItems[3]?.note && (
                <div className="flex items-center gap-1.5 text-xs text-muted-fg">
                  <InformationCircleIcon className="size-3.5" />
                  {inventoryItems[3].note}
                </div>
              )}
            </div>

            {/* Right: Storage breakdown pie chart */}
            <Card>
              <CardHeader>
                <CardTitle>Storage breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <PieChart
                  containerHeight={208}
                  data={storageData}
                  dataKey="value"
                  nameKey="name"
                  variant="donut"
                  showLabel
                  label="1.30 GB"
                  config={{
                    sharepoint: {
                      label: "SharePoint sites",
                      color: "var(--color-chart-1)",
                    },
                    protected: {
                      label: "Protected data",
                      color: "var(--color-chart-2)",
                    },
                    subscription: {
                      label: "Subscription data",
                      color: "var(--color-chart-3)",
                    },
                  }}
                />
                <div className="mt-4 space-y-2">
                  {storageData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-fg">{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value} MB</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Users and Licenses */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <Heading level={3}>Users</Heading>
            <Link href="#" className="text-sm text-primary">
              View details
            </Link>
          </div>
          <Text>64 total · 64 active accounts</Text>
          <BarList data={usersData} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <Heading level={3}>Licenses</Heading>
            <Link href="#" className="text-sm text-primary">
              View report
            </Link>
          </div>
          <Text>4 subscribed</Text>
          <BarList data={licensesData} />
        </section>
      </div>
    </div>
  )
}
