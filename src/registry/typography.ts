import type { ComponentEntry } from "./types.js";

export const typographyComponents: ComponentEntry[] = [
  {
    name: "Heading",
    category: "Typography",
    description: "Semantic heading (h1–h6) with configurable size. Uses Montserrat font.",
    import: 'import { Heading } from "@florexlabs/ui";',
    props: [
      { name: "as", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h2"', description: "HTML heading element" },
      { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"', default: '"lg"', description: "Font size" },
    ],
    example: `<Heading as="h1" size="2xl">Welcome</Heading>`,
  },
  {
    name: "Text",
    category: "Typography",
    description: "Polymorphic text component with variant, size, and weight props. Uses CVA.",
    import: 'import { Text } from "@florexlabs/ui";',
    props: [
      { name: "as", type: '"p" | "span" | "div" | "label"', default: '"p"', description: "HTML element to render" },
      { name: "variant", type: '"default" | "muted" | "brand" | "danger"', default: '"default"', description: "Color variant" },
      { name: "size", type: '"xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl"', default: '"base"', description: "Font size" },
      { name: "weight", type: '"normal" | "medium" | "semibold" | "bold"', default: '"normal"', description: "Font weight" },
    ],
    example: `<Text variant="muted" size="sm">Secondary text</Text>\n<Text variant="brand" weight="bold">Highlighted</Text>`,
  },
  {
    name: "Blockquote",
    category: "Typography",
    description: "Styled blockquote with left border accent and optional citation.",
    import: 'import { Blockquote } from "@florexlabs/ui";',
    props: [
      { name: "children", type: "ReactNode", description: "Quote content" },
      { name: "cite", type: "string", description: "Attribution text" },
    ],
    example: `<Blockquote cite="Florex Labs">Build with purpose.</Blockquote>`,
  },
  {
    name: "Highlight",
    category: "Typography",
    description: "Text highlighter that marks matching substrings with brand color background.",
    import: 'import { Highlight } from "@florexlabs/ui";',
    props: [
      { name: "text", type: "string", description: "Full text to display" },
      { name: "query", type: "string", description: "Substring to highlight" },
    ],
    example: `<Highlight text="Install @florexlabs/ui today" query="florexlabs" />`,
  },
  {
    name: "List",
    category: "Typography",
    description: "Styled ordered or unordered list. Use with ListItem children.",
    import: 'import { List, ListItem } from "@florexlabs/ui";',
    props: [
      { name: "ordered", type: "boolean", default: "false", description: "Render as ordered list (ol)" },
    ],
    example: `<List>\n  <ListItem>First item</ListItem>\n  <ListItem>Second item</ListItem>\n</List>`,
  },
];
