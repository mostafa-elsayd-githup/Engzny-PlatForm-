import ClientLayout from "../layouts/ClientLayout";
import MyAddress from "../pages/Client/MyAddress";
import MyOrdersPage from "../pages/Client/MyOrdersPage";
import NewOrderPage from "../pages/Client/NewOrderPage";
import ProfileEdit from "../pages/Client/ProfileEdit";
import type { RouteTypeprops } from "../Types/router/RouteType";

export const clientRoutes: RouteTypeprops[] = [
  {
    path: "client",
    element: <ClientLayout />,
    children: [
      {
        index: true,
        element: <NewOrderPage />,
        handle: {
          title: "اختر خدمة الصيانة واطلب فنياً الآن",
          requiresAuth: true,
          roles: ["client"],
        },
      },
      {
        path: "MyOrdersPage",
        element: <MyOrdersPage />,
        handle: {
          title: "سجل طلباتي ومتابعة الفني المباشرة",
          requiresAuth: true,
          roles: ["client"],
        },
      },
      {
        path: "MyAddress",
        element: <MyAddress />,
        handle: {
          title: "بيانات العميل والعناوين المحفوظة",
          requiresAuth: true,
          roles: ["client"],
        },
      },
      {
        path: "ProfileEdit",
        element: <ProfileEdit />,
        handle: {
          title: "تعديل بيانات العميل",
          requiresAuth: true,
          roles: ["client"],
        },
      },
    ],
  },
];
