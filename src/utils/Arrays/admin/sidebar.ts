import { CircleFadingPlus, Layers2, LayoutPanelLeft, TrendingUp, Users2 } from "lucide-react";
import type { navBarList } from "../../../Types/SidBar";

export const adminNavList: navBarList[] = [
  {
    id: 1,
    path: "/admin",
    namePage: "إدارة الطلبات والشبكة",
    icon: LayoutPanelLeft,
  },
  {
    id: 2,
    path: "/admin/worker",
    namePage: "إدارة الفنيين",
    icon: Users2,
  },
  {
    id: 3,
    path: "/admin/services",
    namePage: "كتالوج الخدمات والأسعار",
    icon: Layers2,
  },
  {
    id: 4,
    path: "/admin/applicants",
    namePage: "العاملين التقدمين",
    icon: CircleFadingPlus,
  },
  {
    id: 5,
    path: "/admin/financials",
    namePage: "التقارير والماليات",
    icon: TrendingUp,
  }
];
