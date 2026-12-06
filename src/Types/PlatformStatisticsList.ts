import type { LucideIcon } from "lucide-react";

export interface PlatformStatisticsPropType {
  id: number;
  icon: LucideIcon;
  someTitle?: string;
  mainTitle: string;
  rating: string;
  color: string;
}
