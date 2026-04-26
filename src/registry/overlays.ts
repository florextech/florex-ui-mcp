import type { ComponentEntry } from "./types.js";

export const overlaysComponents: ComponentEntry[] = [
  {
    name: "Modal",
    category: "Overlays",
    description: "Dialog modal using native <dialog> with backdrop blur. Controlled via open/onClose.",
    import: 'import { Modal } from "@florexlabs/ui";',
    props: [
      { name: "open", type: "boolean", description: "Whether the modal is open" },
      { name: "onClose", type: "() => void", description: "Called when modal is closed" },
      { name: "children", type: "ReactNode", description: "Modal content" },
    ],
    example: `const [open, setOpen] = useState(false);\n<Button onClick={() => setOpen(true)}>Open</Button>\n<Modal open={open} onClose={() => setOpen(false)}>\n  <Heading as="h3" size="md">Title</Heading>\n  <Text variant="muted">Modal content here.</Text>\n</Modal>`,
  },
  {
    name: "Drawer",
    category: "Overlays",
    description: "Slide-in panel from left or right using native <dialog>.",
    import: 'import { Drawer } from "@florexlabs/ui";',
    props: [
      { name: "open", type: "boolean", description: "Whether the drawer is open" },
      { name: "onClose", type: "() => void", description: "Called when drawer is closed" },
      { name: "side", type: '"left" | "right"', default: '"right"', description: "Which side the drawer slides from" },
      { name: "children", type: "ReactNode", description: "Drawer content" },
    ],
    example: `<Drawer open={open} onClose={() => setOpen(false)} side="right">\n  <Heading as="h3" size="md">Settings</Heading>\n</Drawer>`,
  },
  {
    name: "Popover",
    category: "Overlays",
    description: "Click-triggered floating content panel positioned below the trigger.",
    import: 'import { Popover } from "@florexlabs/ui";',
    props: [
      { name: "trigger", type: "ReactNode", description: "Element that triggers the popover" },
      { name: "children", type: "ReactNode", description: "Popover content" },
    ],
    example: `<Popover trigger={<Button variant="secondary">Info</Button>}>\n  <Text size="sm">Additional details here.</Text>\n</Popover>`,
  },
  {
    name: "Tooltip",
    category: "Overlays",
    description: "Hover/focus tooltip using CSS-only show/hide with configurable position.",
    import: 'import { Tooltip } from "@florexlabs/ui";',
    props: [
      { name: "content", type: "string", description: "Tooltip text" },
      { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Tooltip position" },
      { name: "children", type: "ReactNode", description: "Trigger element" },
    ],
    example: `<Tooltip content="Copy to clipboard" side="top">\n  <IconButton icon={<Copy size={16} />} aria-label="Copy" />\n</Tooltip>`,
  },
];
