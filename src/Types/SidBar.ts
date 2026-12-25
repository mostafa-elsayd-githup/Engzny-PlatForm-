import type { LucideIcon } from "lucide-react";
import type { ElementType } from "react";

export interface navBarList {
  id: number;
  path: string;
  namePage: string;
  icon: LucideIcon;
}

export type NavItem = {
  id: string | number;
  path: string;
  namePage: string;
  icon: ElementType;
};

export type DesktopSidebarProps = {
  items: NavItem[];
  rootPath: string;
  roleLabel: string;
  onLogout: () => void;
  isPending: boolean;
};
