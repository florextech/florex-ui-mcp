export interface ComponentProp {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface ComponentEntry {
  name: string;
  category: string;
  description: string;
  import: string;
  props: ComponentProp[];
  example: string;
}
