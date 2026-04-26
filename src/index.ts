#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { allComponents, categories } from "./registry/index.js";
import { designTokens } from "./tokens.js";

const server = new McpServer({
  name: "florex-ui-mcp",
  version: "0.1.0",
});

// Tool: list_components
server.tool(
  "list_components",
  "List all available @florexlabs/ui components organized by category",
  {},
  async () => {
    const lines: string[] = [`@florexlabs/ui — ${allComponents.length} components\n`];
    for (const [cat, comps] of Object.entries(categories)) {
      lines.push(`## ${cat}`);
      for (const c of comps) {
        lines.push(`  - ${c.name}: ${c.description}`);
      }
      lines.push("");
    }
    return { content: [{ type: "text", text: lines.join("\n") }] };
  },
);

// Tool: get_component_docs
server.tool(
  "get_component_docs",
  "Get documentation, props, and usage examples for a specific @florexlabs/ui component",
  { component: z.string().describe("Component name (e.g. Button, Card, Tabs)") },
  async ({ component }) => {
    const entry = allComponents.find(
      (c) => c.name.toLowerCase() === component.toLowerCase(),
    );
    if (!entry) {
      const names = allComponents.map((c) => c.name).join(", ");
      return {
        content: [{ type: "text", text: `Component "${component}" not found.\n\nAvailable: ${names}` }],
        isError: true,
      };
    }

    const propsTable = entry.props
      .map((p) => `| ${p.name} | ${p.type} | ${p.default ?? "—"} | ${p.description} |`)
      .join("\n");

    const text = [
      `# ${entry.name}`,
      `**Category:** ${entry.category}`,
      `**Description:** ${entry.description}`,
      "",
      `## Import`,
      "```tsx",
      entry.import,
      "```",
      "",
      `## Props`,
      "| Prop | Type | Default | Description |",
      "|------|------|---------|-------------|",
      propsTable,
      "",
      `## Example`,
      "```tsx",
      entry.example,
      "```",
    ].join("\n");

    return { content: [{ type: "text", text }] };
  },
);

// Tool: generate_component_code
server.tool(
  "generate_component_code",
  "Generate TSX code using @florexlabs/ui components for a given use case description",
  { description: z.string().describe("Description of the UI to build (e.g. 'login form', 'pricing card')") },
  async ({ description }) => {
    const desc = description.toLowerCase();
    const imports = new Set<string>();
    const matched: typeof allComponents = [];

    const keywords: Record<string, string[]> = {
      Button: ["button", "submit", "action", "cta", "click"],
      Input: ["input", "field", "text", "email", "password", "form", "login", "search"],
      Textarea: ["textarea", "message", "comment", "description", "bio"],
      Card: ["card", "panel", "container", "box", "pricing"],
      Badge: ["badge", "tag", "label", "status"],
      Modal: ["modal", "dialog", "popup", "confirm"],
      Alert: ["alert", "notification", "warning", "error", "info"],
      Select: ["select", "dropdown", "choose", "option"],
      Checkbox: ["checkbox", "check", "agree", "terms"],
      Switch: ["switch", "toggle"],
      Label: ["label", "form"],
      FormMessage: ["error", "validation", "form"],
      Avatar: ["avatar", "user", "profile", "photo"],
      Table: ["table", "list", "data", "grid", "rows"],
      Tabs: ["tabs", "tab", "sections"],
      Spinner: ["loading", "spinner", "wait"],
      Skeleton: ["skeleton", "loading", "placeholder"],
      Progress: ["progress", "bar", "loading"],
      Heading: ["heading", "title", "header", "h1", "h2"],
      Text: ["text", "paragraph", "description"],
      Divider: ["divider", "separator", "line"],
      Tooltip: ["tooltip", "hint", "hover"],
      Drawer: ["drawer", "sidebar", "panel", "slide"],
      Breadcrumb: ["breadcrumb", "navigation", "path"],
      Pagination: ["pagination", "pages", "paging"],
      EmptyState: ["empty", "no data", "placeholder"],
      Stack: ["stack", "layout", "flex"],
      Container: ["container", "page", "wrapper"],
      Section: ["section", "hero", "landing"],
      Navbar: ["navbar", "nav", "header", "navigation"],
      CopyCommand: ["copy", "command", "terminal", "install"],
      RadioGroup: ["radio", "option", "choice"],
      IconButton: ["icon button", "icon"],
      Tag: ["tag", "chip", "removable"],
      Status: ["status", "online", "offline"],
      Stat: ["stat", "metric", "kpi", "number"],
      Steps: ["steps", "wizard", "stepper", "multi-step"],
      Menu: ["menu", "dropdown", "context"],
      Popover: ["popover", "popup", "floating"],
      Accordion: ["accordion", "faq", "collapsible", "expand"],
      Code: ["code", "inline code"],
      CodeBlock: ["code block", "snippet", "pre"],
      Kbd: ["keyboard", "shortcut", "kbd"],
      Timeline: ["timeline", "history", "events"],
      TreeView: ["tree", "file", "folder", "hierarchy"],
      DataList: ["data list", "key value", "details"],
      List: ["list", "items", "bullet"],
      Blockquote: ["quote", "blockquote", "testimonial"],
      Highlight: ["highlight", "search", "mark"],
    };

    for (const comp of allComponents) {
      const kws = keywords[comp.name];
      if (kws?.some((kw) => desc.includes(kw))) {
        matched.push(comp);
        imports.add(comp.import);
      }
    }

    if (matched.length === 0) {
      matched.push(...allComponents.filter((c) => ["Button", "Card", "Input", "Heading", "Text"].includes(c.name)));
      matched.forEach((c) => imports.add(c.import));
    }

    const importBlock = [...imports].join("\n");
    const text = [
      `// Generated for: "${description}"`,
      `// Uses ${matched.length} @florexlabs/ui components`,
      "",
      `${importBlock}`,
      "",
      `export default function GeneratedUI() {`,
      `  return (`,
      `    <Card variant="hover" padding="lg">`,
      ...matched.slice(0, 6).map((c) => `      {/* ${c.name}: ${c.description} */}`),
      `      {/* Compose using the components above */}`,
      `    </Card>`,
      `  );`,
      `}`,
      "",
      "// Component examples for reference:",
      ...matched.map((c) => `\n// --- ${c.name} ---\n${c.example}`),
    ].join("\n");

    return { content: [{ type: "text", text }] };
  },
);

// Tool: get_design_tokens
server.tool(
  "get_design_tokens",
  "Get the Florex Labs design tokens (colors, spacing, radius, shadows, fonts)",
  {},
  async () => {
    const sections = Object.entries(designTokens).map(([section, tokens]) => {
      const entries = Object.entries(tokens)
        .map(([k, v]) => `  ${k}: ${v}`)
        .join("\n");
      return `## ${section}\n${entries}`;
    });

    const text = [
      "# @florexlabs/ui Design Tokens",
      "",
      'Import CSS: `import "@florexlabs/ui/florex.css";`',
      'Import JS: `import { colors, spacing, radius, shadows } from "@florexlabs/ui";`',
      "",
      ...sections,
    ].join("\n");

    return { content: [{ type: "text", text }] };
  },
);

// Tool: get_setup_instructions
server.tool(
  "get_setup_instructions",
  "Get installation and setup instructions for @florexlabs/ui",
  {},
  async () => {
    const text = `# @florexlabs/ui Setup

## Install
\`\`\`bash
pnpm add @florexlabs/ui
# peer dependencies
pnpm add react react-dom tailwindcss
# icons (optional, recommended)
pnpm add @phosphor-icons/react
\`\`\`

## Setup
\`\`\`tsx
// 1. Import CSS tokens in your app entry (e.g. main.tsx or layout.tsx)
import "@florexlabs/ui/florex.css";

// 2. Import and use components
import { Button, Card, Input, Badge } from "@florexlabs/ui";
\`\`\`

## Peer Dependencies
- react >= 18
- react-dom >= 18
- tailwindcss >= 4
- @phosphor-icons/react >= 2 (optional)

## Key Dependencies (included)
- class-variance-authority (CVA) for variant management
- clsx + tailwind-merge via the \`cn()\` utility

## Design System
- **Dark-first** theme with green/lime brand accents
- **Fonts:** Montserrat (headings), Poppins (body)
- **CSS Variables:** All tokens available as custom properties
- **TypeScript:** Full type safety with exported types
- **Tree-shakeable:** ESM + CJS, import only what you use

## Links
- npm: https://www.npmjs.com/package/@florexlabs/ui
- Storybook: https://florextech.github.io/florex-ui/
- GitHub: https://github.com/florextech/florex-ui`;

    return { content: [{ type: "text", text }] };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
