export type NavId =
  | "create"
  | "library"
  | "upscale"
  | "projects"
  | "workflows";

export type CreationTone = "dune" | "harbor" | "ember" | "grove" | "mist" | "slate";

export type Creation = {
  id: string;
  title: string;
  meta: string;
  tone: CreationTone;
};

export type QuickTool = {
  id: string;
  label: string;
  description: string;
};

export const NAV_ITEMS: { id: NavId; label: string }[] = [
  { id: "create", label: "Create" },
  { id: "library", label: "Library" },
  { id: "upscale", label: "Upscale" },
  { id: "projects", label: "Projects" },
  { id: "workflows", label: "Workflows" },
];

export const CREATIONS: Creation[] = [
  {
    id: "c1",
    title: "Coastal glass house",
    meta: "Upscale · 4×",
    tone: "harbor",
  },
  {
    id: "c2",
    title: "Desert pavilion dusk",
    meta: "Generate · 16:9",
    tone: "dune",
  },
  {
    id: "c3",
    title: "Studio still life",
    meta: "Relight · warm",
    tone: "ember",
  },
  {
    id: "c4",
    title: "Forest path haze",
    meta: "Generate · 3:4",
    tone: "grove",
  },
  {
    id: "c5",
    title: "Porcelain geometry",
    meta: "Variations · 3",
    tone: "mist",
  },
  {
    id: "c6",
    title: "Night market lane",
    meta: "Upscale · 2×",
    tone: "slate",
  },
];

export const QUICK_TOOLS: QuickTool[] = [
  {
    id: "t1",
    label: "Text to image",
    description: "Start from a prompt with model presets.",
  },
  {
    id: "t2",
    label: "Enhance",
    description: "Upscale and recover detail from a still.",
  },
  {
    id: "t3",
    label: "Open library",
    description: "Characters, styles, and reusable assets.",
  },
];
