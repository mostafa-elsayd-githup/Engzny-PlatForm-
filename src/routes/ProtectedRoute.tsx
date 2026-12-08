import { Navigate, Outlet, useMatches } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { RouteHandle, UserRole } from "../Types/router/RouteType";
import { useAuthRole } from "../Hooks/auth/useAuthRole";
import AuthLoadingScreen from "../LoadingScreen";

const TOKEN_KEY = "Engzny_hub_access_token";

export default function ProtectedRoute() {
  const matches = useMatches();
  const queryClient = useQueryClient();

  const token = localStorage.getItem(TOKEN_KEY);
  const cachedRole = queryClient.getQueryData<{ role?: UserRole } | UserRole>([
    "auth",
    "role",
  ]);

  const roleFromCache =
    typeof cachedRole === "object" && cachedRole !== null
      ? cachedRole.role
      : cachedRole;

  const { data: fetchedRole, isLoading } = useAuthRole();
  const userRole = roleFromCache ?? fetchedRole ?? undefined;

  const currentMatch = [...matches]
    .reverse()
    .find((m) => Boolean((m.handle as RouteHandle | undefined)?.requiresAuth));

  const handle = currentMatch?.handle as RouteHandle | undefined;
  const requiresAuth = handle?.requiresAuth ?? false;

  if (!requiresAuth) {
    return <Outlet />;
  }
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (isLoading && !userRole) {
    return <AuthLoadingScreen />;
  }
  if (!userRole) return <Navigate to="/login" replace />;
  const allowedRoles = handle?.roles ?? [];
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    const fallbackRoute =
      userRole === "admin"
        ? "/admin"
        : userRole === "worker"
          ? "/worker"
          : "/client";

    return <Navigate to={fallbackRoute} replace />;
  }
  return <Outlet />;
}
