export type UserRole = "admin" | "worker" | "client";

export interface RouteHandle {
  title: string;
  requiresAuth: boolean;
  roles: UserRole[];
}

export type ChildRouteConfig =
  | {
      index: true;
      path?: never;
      element: React.ReactNode;
      handle: RouteHandle;
    }
  | {
      index?: false;
      path: string;
      element: React.ReactNode;
      handle: RouteHandle;
    };

export interface RouteTypeprops {
  path: string;
  element: React.ReactNode;
  children: ChildRouteConfig[];
}