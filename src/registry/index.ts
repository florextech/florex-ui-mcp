export type { ComponentEntry, ComponentProp } from "./types.js";
export { formsComponents } from "./forms.js";
export { dataDisplayComponents } from "./data-display.js";
export { typographyComponents } from "./typography.js";
export { feedbackComponents } from "./feedback.js";
export { navigationComponents } from "./navigation.js";
export { overlaysComponents } from "./overlays.js";
export { layoutComponents, utilityComponents } from "./layout.js";

import { formsComponents } from "./forms.js";
import { dataDisplayComponents } from "./data-display.js";
import { typographyComponents } from "./typography.js";
import { feedbackComponents } from "./feedback.js";
import { navigationComponents } from "./navigation.js";
import { overlaysComponents } from "./overlays.js";
import { layoutComponents, utilityComponents } from "./layout.js";
import type { ComponentEntry } from "./types.js";

export const allComponents: ComponentEntry[] = [
  ...formsComponents,
  ...dataDisplayComponents,
  ...typographyComponents,
  ...feedbackComponents,
  ...navigationComponents,
  ...overlaysComponents,
  ...layoutComponents,
  ...utilityComponents,
];

export const categories: Record<string, ComponentEntry[]> = {
  Forms: formsComponents,
  "Data Display": dataDisplayComponents,
  Typography: typographyComponents,
  Feedback: feedbackComponents,
  Navigation: navigationComponents,
  Overlays: overlaysComponents,
  Layout: layoutComponents,
  Utility: utilityComponents,
};
