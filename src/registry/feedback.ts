import type { ComponentEntry } from "./types.js";

export const feedbackComponents: ComponentEntry[] = [
  {
    name: "Alert",
    category: "Feedback",
    description: "Contextual alert banner with icon support and semantic variants.",
    import: 'import { Alert } from "@florexlabs/ui";',
    props: [
      { name: "variant", type: '"info" | "success" | "warning" | "danger"', default: '"info"', description: "Alert type" },
      { name: "icon", type: "ReactNode", description: "Optional icon element" },
      { name: "children", type: "ReactNode", description: "Alert content" },
    ],
    example: `import { Warning } from "@phosphor-icons/react";\n<Alert variant="warning" icon={<Warning size={18} />}>Check your config</Alert>`,
  },
  {
    name: "EmptyState",
    category: "Feedback",
    description: "Centered placeholder for empty content areas with icon, title, description, and action.",
    import: 'import { EmptyState } from "@florexlabs/ui";',
    props: [
      { name: "icon", type: "ReactNode", description: "Decorative icon" },
      { name: "title", type: "string", description: "Main heading" },
      { name: "description", type: "string", description: "Supporting text" },
      { name: "action", type: "ReactNode", description: "CTA button or link" },
    ],
    example: `<EmptyState\n  title="No projects yet"\n  description="Create your first project to get started."\n  action={<Button>Create project</Button>}\n/>`,
  },
  {
    name: "Spinner",
    category: "Feedback",
    description: "Animated SVG loading spinner.",
    import: 'import { Spinner } from "@florexlabs/ui";',
    props: [
      { name: "className", type: "string", description: "Size and color via Tailwind classes (e.g. 'size-6 text-brand-600')" },
    ],
    example: `<Spinner className="size-6" />`,
  },
  {
    name: "Skeleton",
    category: "Feedback",
    description: "Animated placeholder for loading content.",
    import: 'import { Skeleton } from "@florexlabs/ui";',
    props: [
      { name: "circle", type: "boolean", default: "false", description: "Render as circle (for avatars)" },
      { name: "className", type: "string", description: "Custom dimensions via Tailwind" },
    ],
    example: `<Skeleton className="h-4 w-48" />\n<Skeleton circle className="size-10" />`,
  },
  {
    name: "Progress",
    category: "Feedback",
    description: "Horizontal progress bar with brand color fill.",
    import: 'import { Progress } from "@florexlabs/ui";',
    props: [
      { name: "value", type: "number", description: "Progress percentage (0–100)" },
      { name: "size", type: '"sm" | "md"', default: '"md"', description: "Bar height" },
    ],
    example: `<Progress value={65} size="md" />`,
  },
];
