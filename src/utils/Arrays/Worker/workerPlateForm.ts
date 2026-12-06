import { Briefcase, Star, Wallet } from "lucide-react";
import type { PlatformStatisticsPropType } from "../../../Types/PlatformStatisticsList";

export const PlatformStatisticsList: PlatformStatisticsPropType[] = [
  {
    id: 1,
    icon: Briefcase,
    mainTitle: "مهام جارية الآن",
    rating: "1000",
    color: "--iconList-color",
  },
  {
    id: 2,
    icon: Wallet,
    mainTitle: "أرباح الأسبوع الصافية",
    rating: "42",
    color: "--BrandEmerald-Color",
  },
  {
    id: 4,
    icon: Star,
    mainTitle: "تقييم العملاء لك",
    rating: "4.9 / 5",
    color: "--iconRate-color",
  },
];
