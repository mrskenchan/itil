import type { LucideIcon } from "lucide-react";
import { Compass, FileText, Crosshair, Layers } from "lucide-react";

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
