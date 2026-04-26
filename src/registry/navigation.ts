import type { ComponentEntry } from "./types.js";

export const navigationComponents: ComponentEntry[] = [
  {
    name: "Tabs",
    category: "Navigation",
    description: "Tab navigation with context-based state. Compound: Tabs, TabsList, TabsTrigger, TabsContent.",
    import: 'import { Tabs, TabsList, TabsTrigger, TabsContent } from "@florexlabs/ui";',
    props: [
      { name: "defaultValue", type: "string", description: "Initially active tab value" },
    ],
    example: `<Tabs defaultValue="tab1">\n  <TabsList>\n    <TabsTrigger value="tab1">Tab 1</TabsTrigger>\n    <TabsTrigger value="tab2">Tab 2</TabsTrigger>\n  </TabsList>\n  <TabsContent value="tab1">Content 1</TabsContent>\n  <TabsContent value="tab2">Content 2</TabsContent>\n</Tabs>`,
  },
  {
    name: "Accordion",
    category: "Navigation",
    description: "Collapsible sections using native <details>. Compound: Accordion, AccordionItem, AccordionTrigger, AccordionContent.",
    import: 'import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Additional CSS classes" },
    ],
    example: `<Accordion>\n  <AccordionItem>\n    <AccordionTrigger>What is Florex UI?</AccordionTrigger>\n    <AccordionContent>A dark-first React component library.</AccordionContent>\n  </AccordionItem>\n</Accordion>`,
  },
  {
    name: "Breadcrumb",
    category: "Navigation",
    description: "Breadcrumb navigation with slash separators. Compound: Breadcrumb, BreadcrumbItem, BreadcrumbLink.",
    import: 'import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Additional CSS classes" },
    ],
    example: `<Breadcrumb>\n  <BreadcrumbLink href="/">Home</BreadcrumbLink>\n  <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>\n  <BreadcrumbItem>Button</BreadcrumbItem>\n</Breadcrumb>`,
  },
  {
    name: "Pagination",
    category: "Navigation",
    description: "Page navigation with prev/next buttons and numbered pages.",
    import: 'import { Pagination } from "@florexlabs/ui";',
    props: [
      { name: "page", type: "number", description: "Current page (1-based)" },
      { name: "totalPages", type: "number", description: "Total number of pages" },
      { name: "onPageChange", type: "(page: number) => void", description: "Called when page changes" },
    ],
    example: `<Pagination page={1} totalPages={10} onPageChange={setPage} />`,
  },
  {
    name: "Steps",
    category: "Navigation",
    description: "Step indicator for multi-step flows. Compound: Steps, Step.",
    import: 'import { Steps, Step } from "@florexlabs/ui";',
    props: [
      { name: "current", type: "number", description: "Current step index (0-based)" },
    ],
    example: `<Steps current={1}>\n  <Step title="Account" description="Create account" />\n  <Step title="Profile" description="Set up profile" />\n  <Step title="Done" />\n</Steps>`,
  },
  {
    name: "Menu",
    category: "Navigation",
    description: "Dropdown menu with trigger. Compound: Menu, MenuTrigger, MenuContent, MenuItem.",
    import: 'import { Menu, MenuTrigger, MenuContent, MenuItem } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Additional CSS classes" },
    ],
    example: `<Menu>\n  <MenuTrigger>Options</MenuTrigger>\n  <MenuContent>\n    <MenuItem onClick={() => {}}>Edit</MenuItem>\n    <MenuItem onClick={() => {}}>Delete</MenuItem>\n  </MenuContent>\n</Menu>`,
  },
];
