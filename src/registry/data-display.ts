import type { ComponentEntry } from "./types.js";

export const dataDisplayComponents: ComponentEntry[] = [
  {
    name: "Card",
    category: "Data Display",
    description: "Container card with backdrop blur. Compound: Card, CardHeader, CardTitle, CardDescription, CardContent.",
    import: 'import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@florexlabs/ui";',
    props: [
      { name: "variant", type: '"default" | "muted" | "hover"', default: '"default"', description: "Visual style" },
      { name: "padding", type: '"none" | "sm" | "md" | "lg"', default: '"md"', description: "Internal padding" },
    ],
    example: `<Card variant="hover">\n  <CardHeader>\n    <CardTitle>Title</CardTitle>\n    <CardDescription>Description</CardDescription>\n  </CardHeader>\n  <CardContent>Content here</CardContent>\n</Card>`,
  },
  {
    name: "Badge",
    category: "Data Display",
    description: "Small status label with color tones.",
    import: 'import { Badge } from "@florexlabs/ui";',
    props: [
      { name: "tone", type: '"neutral" | "brand" | "success" | "warning" | "danger"', default: '"neutral"', description: "Color tone" },
    ],
    example: `<Badge tone="brand">New</Badge>\n<Badge tone="danger">Error</Badge>`,
  },
  {
    name: "Tag",
    category: "Data Display",
    description: "Removable tag/chip with close button.",
    import: 'import { Tag } from "@florexlabs/ui";',
    props: [
      { name: "variant", type: '"subtle" | "solid"', default: '"subtle"', description: "Visual style" },
      { name: "onClose", type: "() => void", description: "If provided, shows a close button" },
    ],
    example: `<Tag variant="subtle" onClose={() => {}}>React</Tag>\n<Tag variant="solid">TypeScript</Tag>`,
  },
  {
    name: "Avatar",
    category: "Data Display",
    description: "User avatar with image or initials fallback.",
    import: 'import { Avatar } from "@florexlabs/ui";',
    props: [
      { name: "src", type: "string", description: "Image URL" },
      { name: "name", type: "string", description: "User name (used for alt text and initials fallback)" },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Avatar size" },
    ],
    example: `<Avatar src="/photo.jpg" name="John Doe" size="md" />\n<Avatar name="JD" />`,
  },
  {
    name: "Table",
    category: "Data Display",
    description: "Semantic table with styled sub-components: Table, TableHeader, TableBody, TableRow, TableHead, TableCell.",
    import: 'import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Additional CSS classes on each sub-component" },
    ],
    example: `<Table>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Name</TableHead>\n      <TableHead>Role</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow>\n      <TableCell>Alice</TableCell>\n      <TableCell>Engineer</TableCell>\n    </TableRow>\n  </TableBody>\n</Table>`,
  },
  {
    name: "Code",
    category: "Data Display",
    description: "Inline code snippet with monospace font and brand color.",
    import: 'import { Code } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "ReactNode", description: "Code text" },
    ],
    example: `<Code>npm install @florexlabs/ui</Code>`,
  },
  {
    name: "CodeBlock",
    category: "Data Display",
    description: "Multi-line code block with optional title and copy button.",
    import: 'import { CodeBlock } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "string", description: "Code string content" },
      { name: "title", type: "string", description: "Optional filename/title shown in header" },
    ],
    example: `<CodeBlock title="install.sh">pnpm add @florexlabs/ui</CodeBlock>`,
  },
  {
    name: "Kbd",
    category: "Data Display",
    description: "Keyboard shortcut indicator styled as a key cap.",
    import: 'import { Kbd } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "ReactNode", description: "Key text" },
    ],
    example: `<Kbd>⌘</Kbd> + <Kbd>K</Kbd>`,
  },
  {
    name: "Status",
    category: "Data Display",
    description: "Status indicator with a colored glowing dot and label.",
    import: 'import { Status } from "@florexlabs/ui";',
    props: [
      { name: "value", type: '"success" | "warning" | "danger" | "neutral"', description: "Status type controlling dot color" },
      { name: "children", type: "ReactNode", description: "Status label text" },
    ],
    example: `<Status value="success">Online</Status>\n<Status value="danger">Offline</Status>`,
  },
  {
    name: "Stat",
    category: "Data Display",
    description: "Statistic display with label, large value, optional trend arrow, and help text.",
    import: 'import { Stat } from "@florexlabs/ui";',
    props: [
      { name: "label", type: "string", description: "Stat label" },
      { name: "value", type: "string | number", description: "Main value" },
      { name: "helpText", type: "string", description: "Additional context text" },
      { name: "trend", type: '"up" | "down" | "neutral"', description: "Trend arrow indicator" },
    ],
    example: `<Stat label="Revenue" value="$12,400" trend="up" helpText="+12% from last month" />`,
  },
  {
    name: "DataList",
    category: "Data Display",
    description: "Key-value pair list using dl/dt/dd. Use with DataListItem children.",
    import: 'import { DataList, DataListItem } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "ReactNode", description: "DataListItem children" },
    ],
    example: `<DataList>\n  <DataListItem label="Name">John Doe</DataListItem>\n  <DataListItem label="Email">john@example.com</DataListItem>\n</DataList>`,
  },
];
