import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  category: string;
  price: string;
  rating: string;
  provider: string;
  icon: LucideIcon;
  color: string;
  bg: string;
};
export type Category = {
  title: string;
  count: number;
  icon: LucideIcon;
  color: string;
  bg: string;
};
