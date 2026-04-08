import { ChevronDownIcon, PlusIcon, ViewColumnsIcon } from "@heroicons/react/24/outline"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@/components/ui/table"

interface DocumentRow {
  id: number
  header: string
  sectionType: string
  status: "Done" | "In Process"
  target: number
  limit: number
  reviewer: string
}

const data: DocumentRow[] = [
  { id: 1, header: "Cover page", sectionType: "Cover page", status: "In Process", target: 18, limit: 5, reviewer: "Eddie Lake" },
  { id: 2, header: "Table of contents", sectionType: "Table of contents", status: "Done", target: 29, limit: 24, reviewer: "Eddie Lake" },
  { id: 3, header: "Executive summary", sectionType: "Narrative", status: "Done", target: 10, limit: 13, reviewer: "Eddie Lake" },
  { id: 4, header: "Technical approach", sectionType: "Narrative", status: "Done", target: 27, limit: 23, reviewer: "Jamik Tashpulatov" },
  { id: 5, header: "Design", sectionType: "Narrative", status: "In Process", target: 2, limit: 16, reviewer: "Jamik Tashpulatov" },
  { id: 6, header: "Capabilities", sectionType: "Narrative", status: "In Process", target: 20, limit: 8, reviewer: "Jamik Tashpulatov" },
  { id: 7, header: "Integration with existing systems", sectionType: "Narrative", status: "In Process", target: 19, limit: 21, reviewer: "Jamik Tashpulatov" },
  { id: 8, header: "Innovation and Advantages", sectionType: "Narrative", status: "Done", target: 25, limit: 26, reviewer: "Assign reviewer" },
  { id: 9, header: "Overview of EMR's Innovative Solutions", sectionType: "Technical content", status: "Done", target: 7, limit: 23, reviewer: "Assign reviewer" },
  { id: 10, header: "Advanced Algorithms and Machine Learning", sectionType: "Narrative", status: "Done", target: 30, limit: 28, reviewer: "Assign reviewer" },
]

function StatusBadge({ status }: { status: DocumentRow["status"] }) {
  return (
    <span className="flex items-center gap-1.5 text-sm">
      <span
        className={`inline-block size-2 rounded-full ${
          status === "Done" ? "bg-success" : "bg-muted-fg"
        }`}
      />
      {status}
    </span>
  )
}

export function DataTable() {
  return (
    <Tabs className="w-full self-stretch">
      <div className="flex items-center justify-between gap-2">
        <TabList>
          <Tab id="outline">Outline</Tab>
          <Tab id="past-performance">
            Past Performance
            <Badge intent="secondary" className="ml-1">3</Badge>
          </Tab>
          <Tab id="key-personnel">
            Key Personnel
            <Badge intent="secondary" className="ml-1">2</Badge>
          </Tab>
          <Tab id="focus-documents">Focus Documents</Tab>
        </TabList>
        <div className="flex items-center gap-2">
          <Button intent="outline" size="sm">
            <ViewColumnsIcon data-slot="icon" />
            Customize Columns
            <ChevronDownIcon data-slot="icon" />
          </Button>
          <Button intent="outline" size="sm">
            <PlusIcon data-slot="icon" />
            Add Section
          </Button>
        </div>
      </div>
      <TabPanels>
        <TabPanel id="outline" className="mt-4">
          <Table selectionMode="multiple" selectionBehavior="toggle">
            <TableHeader>
              <TableColumn isRowHeader>Header</TableColumn>
              <TableColumn>Section Type</TableColumn>
              <TableColumn>Status</TableColumn>
              <TableColumn>Target</TableColumn>
              <TableColumn>Limit</TableColumn>
              <TableColumn>Reviewer</TableColumn>
            </TableHeader>
            <TableBody items={data}>
              {(item) => (
                <TableRow id={item.id}>
                  <TableCell className="font-medium">{item.header}</TableCell>
                  <TableCell>{item.sectionType}</TableCell>
                  <TableCell><StatusBadge status={item.status} /></TableCell>
                  <TableCell>{item.target}</TableCell>
                  <TableCell>{item.limit}</TableCell>
                  <TableCell>{item.reviewer}</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between px-4 py-3 text-sm text-muted-fg">
            <span>0 of {data.length} row(s) selected.</span>
            <span>Page 1 of 1</span>
          </div>
        </TabPanel>
        <TabPanel id="past-performance" className="mt-4">
          <div className="flex items-center justify-center py-16 text-muted-fg">
            Past Performance content
          </div>
        </TabPanel>
        <TabPanel id="key-personnel" className="mt-4">
          <div className="flex items-center justify-center py-16 text-muted-fg">
            Key Personnel content
          </div>
        </TabPanel>
        <TabPanel id="focus-documents" className="mt-4">
          <div className="flex items-center justify-center py-16 text-muted-fg">
            Focus Documents content
          </div>
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}
