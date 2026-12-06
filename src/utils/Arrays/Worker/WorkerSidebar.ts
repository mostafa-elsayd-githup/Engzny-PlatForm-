import { Bell, Briefcase, Wallet } from "lucide-react";
import type { navBarList } from "../../../Types/SidBar"

export const workerNavList: navBarList[] = [
  {
    id: 1,
    path: "/worker",
    namePage: "الطلبات المتاحة الفوري",
    icon: Bell ,
  },
  {
    id: 2,
    path: "/worker/ActiveTask",
    namePage: "مهامى الجاريه",
    icon: Briefcase ,
  },
  {
    id: 3,
    path: "/worker/Profits",
    namePage: "الارباح وسجل الاعمال",
    icon: Wallet ,
  },
];