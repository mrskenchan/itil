import type { LucideIcon } from "lucide-react";
import {
  Compass,
  FileText,
  Crosshair,
  Layers,
  BookOpen,
} from "lucide-react";

export interface NavItem {
  id: "estrategias" | "casos" | "radar" | "repaso";
  index: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "estrategias",
    index: "01",
    label: "Estrategias",
    href: "/",
    icon: Compass,
  },
  {
    id: "casos",
    index: "02",
    label: "Casos",
    href: "/casos",
    icon: FileText,
  },
  {
    id: "radar",
    index: "03",
    label: "Radar",
    href: "/radar",
    icon: Crosshair,
  },
  {
    id: "repaso",
    index: "04",
    label: "Repaso",
    href: "/repaso",
    icon: Layers,
  },
];

export type Eval3TabId = "practicas" | "caso-dsi" | "repaso";

export interface Eval3NavItem {
  id: Eval3TabId;
  index: string;
  label: string;
  mobileLabel: string;
  icon: LucideIcon;
}

export const EVAL3_NAV_ITEMS: Eval3NavItem[] = [
  {
    id: "practicas",
    index: "01",
    label: "34 Prácticas",
    mobileLabel: "34 Prácticas",
    icon: BookOpen,
  },
  {
    id: "caso-dsi",
    index: "02",
    label: "Caso DSI",
    mobileLabel: "Caso DSI",
    icon: FileText,
  },
  {
    id: "repaso",
    index: "03",
    label: "Repaso Ev. 3",
    mobileLabel: "Repaso Ev. 3",
    icon: Layers,
  },
];

export function getActiveNavItem(pathname: string): NavItem {
  if (pathname.startsWith("/casos")) {
    return NAV_ITEMS[1];
  }
  if (pathname.startsWith("/radar")) {
    return NAV_ITEMS[2];
  }
  if (pathname.startsWith("/repaso")) {
    return NAV_ITEMS[3];
  }
  return NAV_ITEMS[0];
}
