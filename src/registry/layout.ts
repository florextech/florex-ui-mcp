import type { ComponentEntry } from "./types.js";

export const layoutComponents: ComponentEntry[] = [
  {
    name: "Container",
    category: "Layout",
    description: "Centered max-width container (1280px) with responsive horizontal padding.",
    import: 'import { Container } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Additional CSS classes" },
    ],
    example: `<Container>Page content here</Container>`,
  },
  {
    name: "Section",
    category: "Layout",
    description: "Page section with optional eyebrow, title, description, and glow effect.",
    import: 'import { Section } from "@florexlabs/ui";',
    props: [
      { name: "eyebrow", type: "string", description: "Small uppercase label above title" },
      { name: "title", type: "string", description: "Section heading" },
      { name: "description", type: "string", description: "Section description" },
      { name: "glow", type: "boolean", default: "false", description: "Adds a radial gradient glow at the top" },
    ],
    example: `<Section eyebrow="Features" title="Built for developers" glow>\n  <Card>Feature content</Card>\n</Section>`,
  },
  {
    name: "Navbar",
    category: "Layout",
    description: "Sticky top navigation bar with logo, nav links, and action slots.",
    import: 'import { Navbar } from "@florexlabs/ui";',
    props: [
      { name: "logo", type: "ReactNode", description: "Logo element" },
      { name: "children", type: "ReactNode", description: "Navigation links (hidden on mobile)" },
      { name: "actions", type: "ReactNode", description: "Right-side action buttons" },
    ],
    example: `<Navbar\n  logo={<span className="font-bold">Florex</span>}\n  actions={<Button size="sm">Sign in</Button>}\n>\n  <a href="/docs">Docs</a>\n  <a href="/components">Components</a>\n</Navbar>`,
  },
  {
    name: "Stack",
    category: "Layout",
    description: "Flexbox stack layout with configurable direction and gap.",
    import: 'import { Stack } from "@florexlabs/ui";',
    props: [
      { name: "direction", type: '"row" | "column"', default: '"column"', description: "Flex direction" },
      { name: "gap", type: '"sm" | "md" | "lg"', default: '"md"', description: "Gap between children" },
    ],
    example: `<Stack direction="row" gap="md">\n  <Button>One</Button>\n  <Button variant="secondary">Two</Button>\n</Stack>`,
  },
  {
    name: "Divider",
    category: "Layout",
    description: "Horizontal rule with optional centered label text.",
    import: 'import { Divider } from "@florexlabs/ui";',
    props: [
      { name: "label", type: "string", description: "Optional centered text label" },
    ],
    example: `<Divider />\n<Divider label="or" />`,
  },
  {
    name: "Timeline",
    category: "Layout",
    description: "Vertical timeline with connected dots. Compound: Timeline, TimelineItem.",
    import: 'import { Timeline, TimelineItem } from "@florexlabs/ui";',
    props: [
      { name: "title", type: "string", description: "TimelineItem title" },
      { name: "icon", type: "ReactNode", description: "Custom icon for the dot" },
      { name: "children", type: "ReactNode", description: "TimelineItem description content" },
    ],
    example: `<Timeline>\n  <TimelineItem title="Project created">Initial setup complete.</TimelineItem>\n  <TimelineItem title="First release">v0.1.0 published.</TimelineItem>\n</Timeline>`,
  },
  {
    name: "TreeView",
    category: "Layout",
    description: "Collapsible tree structure using native <details>. Compound: TreeView, TreeNode.",
    import: 'import { TreeView, TreeNode } from "@florexlabs/ui";',
    props: [
      { name: "label", type: "ReactNode", description: "TreeNode label" },
      { name: "defaultOpen", type: "boolean", description: "Whether the node starts expanded" },
      { name: "children", type: "ReactNode", description: "Nested TreeNode children" },
    ],
    example: `<TreeView>\n  <TreeNode label="src" defaultOpen>\n    <TreeNode label="components">\n      <TreeNode label="Button.tsx" />\n    </TreeNode>\n    <TreeNode label="index.ts" />\n  </TreeNode>\n</TreeView>`,
  },
];

export const utilityComponents: ComponentEntry[] = [
  {
    name: "VisuallyHidden",
    category: "Utility",
    description: "Renders content visually hidden but accessible to screen readers (sr-only).",
    import: 'import { VisuallyHidden } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "ReactNode", description: "Content to hide visually" },
    ],
    example: `<VisuallyHidden>Loading complete</VisuallyHidden>`,
  },
  {
    name: "CopyCommand",
    category: "Utility",
    description: "Terminal-style command display with one-click copy to clipboard.",
    import: 'import { CopyCommand } from "@florexlabs/ui";',
    props: [
      { name: "command", type: "string", description: "Command text to display and copy" },
    ],
    example: `<CopyCommand command="pnpm add @florexlabs/ui" />`,
  },
  {
    name: "cn",
    category: "Utility",
    description: "Utility function combining clsx + tailwind-merge for conditional class merging.",
    import: 'import { cn } from "@florexlabs/ui";',
    props: [
      { name: "...inputs", type: "ClassValue[]", description: "Class values to merge" },
    ],
    example: `<div className={cn("p-4 rounded-xl", isActive && "bg-(--brand-600)")}>…</div>`,
  },
];
