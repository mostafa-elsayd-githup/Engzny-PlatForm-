import type { navBarList } from "../../../Types/SidBar"
import { HomeIcon, ListCheck, MapPin } from "lucide-react"

export  const navList: navBarList[] = [
    {
      id: 1,
      path: "/client",
      namePage: "طلب خدمه جديده",
      icon: HomeIcon,
    },
    {
      id: 2,
      path: "/client/MyOrdersPage",
      namePage: "طلباتى ومتابعة",
      icon: ListCheck
    },
    {
      id: 3,
      path: "/client/MyAddress",
      namePage: "عناوينى وبياناتى",
      icon: MapPin,
    },
  ];