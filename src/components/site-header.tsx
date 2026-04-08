import { PlusCircleIcon } from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-bg px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mx-2 h-4" />
      <h1 className="text-base font-medium">Documents</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button intent="outline" size="sm">
          <PlusCircleIcon data-slot="icon" />
          Quick Create
        </Button>
      </div>
    </header>
  )
}
