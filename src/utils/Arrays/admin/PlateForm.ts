import { Star, TableProperties, TrendingUp, Users2 } from "lucide-react";
import type { PlatformStatisticsPropType } from "../../../Types/PlatformStatisticsList";

export const PlatformStatisticsList: PlatformStatisticsPropType[] = [
  {
    id: 1,
    icon: TableProperties,
    someTitle: "هذا الشهر 12%+",
    mainTitle: "اجمالى طلبات الشبكه",
    rating: "1000",
    color: "--iconList-color",
  },
  {
    id: 2,
    icon: Users2,
    someTitle: "من أصل 49 فني",
    mainTitle: "الفنيون النشطون الآن",
    rating: "42",
    color: "--BrandEmerald-Color",
  },
  {
    id: 3,
    icon: TrendingUp,
    someTitle: "+24% نمو",
    mainTitle: "إجمالي الإيرادات (MRR)",
    rating: "128.251",
    color: "--iconRate-color",
  },
  {
    id: 4,
    icon: Star,
    someTitle: "ممتاز جدا",
    mainTitle: "معدل تقييم الخدمة",
    rating: "4.9 / 5",
    color: "--BrandEmerald-Color",
  },
];
  export const specialty = [
    "تكييفات",
    "كهرباء",
    "سباكة",
    "نجارة وألوميتال",
    "أجهزة منزلية",
  ];