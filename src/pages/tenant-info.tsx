import { InformationCircleIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const storageBreakdown = [
  { label: "SharePoint sites", size: "110.17 MB", color: "#7c3aed" },
  { label: "Protected data (for Teams)", size: "344.8 MB", color: "#f97316" },
  { label: "Team's something else", size: "846.58 MB", color: "#3b82f6" },
]

export function TenantInfoPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Contoso</h1>
          <InformationCircleIcon className="size-5 text-muted-fg" />
        </div>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
        <InformationCircleIcon className="size-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm">
          <span className="font-medium text-blue-900">Centralized visibility into tenant usage and settings</span>
          <p className="text-blue-700 mt-0.5">
            A unified, read-only view across admin centers. Quickly review{" "}
            <button className="text-blue-700 underline font-medium">security settings</button>,{" "}
            and{" "}
            <button className="text-blue-700 underline font-medium">lifecycle practices</button>{" "}
            to get a picture of governance maturity.
          </p>
        </div>
      </div>

      {/* High-level Inventory */}
      <section>
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-lg font-semibold">High-level Inventory</h2>
          <InformationCircleIcon className="size-4 text-muted-fg" />
        </div>
        <p className="text-muted-fg text-sm mb-4">A snapshot of tenant size and makeup.</p>

        <div className="flex items-center gap-2 mb-6">
          <Badge intent="primary">Content and storage</Badge>
          <span className="text-muted-fg text-sm">1.01 GB</span>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left column - counts */}
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">14</span>
                <span className="text-sm text-muted-fg">SharePoint sites</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </button>

            <button className="w-full flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">17</span>
                <span className="text-sm text-muted-fg">Groups</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </button>
          </div>

          {/* Center - Pie chart */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative size-48">
              <svg viewBox="0 0 200 200" className="size-full -rotate-90">
                <circle
                  cx="100" cy="100" r="80"
                  fill="none" stroke="#7c3aed" strokeWidth="32"
                  strokeDasharray="502.6" strokeDashoffset="0"
                />
                <circle
                  cx="100" cy="100" r="80"
                  fill="none" stroke="#f97316" strokeWidth="32"
                  strokeDasharray="502.6" strokeDashoffset="-85"
                />
                <circle
                  cx="100" cy="100" r="80"
                  fill="none" stroke="#3b82f6" strokeWidth="32"
                  strokeDasharray="502.6" strokeDashoffset="-220"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-muted-fg">SHAREPOINT STORAGE BREAKDOWN</span>
                <span className="text-sm font-semibold">1.01 GB</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {storageBreakdown.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="font-medium">{item.size}</span>
                  <span className="text-muted-fg">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - more counts */}
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">89</span>
                <span className="text-sm text-muted-fg">Teams</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </button>

            <button className="w-full flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-primary">63</span>
                <span className="text-sm text-muted-fg">Exchange accounts</span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-fg" />
            </button>

            <div className="flex items-center gap-2 text-sm text-muted-fg px-4">
              <InformationCircleIcon className="size-4" />
              <span>1 TB default per user &bull; 1 TB</span>
            </div>
          </div>
        </div>
      </section>

      {/* Users and Licenses */}
      <div className="grid grid-cols-2 gap-6">
        {/* Users */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Users</CardTitle>
                <p className="text-muted-fg text-sm">49 total &bull; 468 accounts</p>
              </div>
              <button className="text-primary text-sm font-medium hover:underline">
                View details
              </button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Simple bar chart visualization */}
            <div className="flex items-end gap-1 h-32">
              {[45, 65, 80, 95, 75, 85, 70, 90, 60, 50, 40, 55].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    backgroundColor: h > 70 ? "#f97316" : "#fdba74",
                  }}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Licenses */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Licenses</CardTitle>
                <p className="text-muted-fg text-sm">4 assigned</p>
              </div>
              <button className="text-primary text-sm font-medium hover:underline">
                View report
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">Microsoft 365 E5</span>
                </div>
                <div className="h-3 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: "35%" }} />
                </div>
              </div>
              <div className="flex items-end gap-1 h-24">
                {[30, 45, 55, 40, 35, 50, 45, 60, 55, 50, 45, 40].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-primary/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
