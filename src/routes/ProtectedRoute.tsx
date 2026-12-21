import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import useUserRole from "../Hooks/auth/useAuthRole";
import AuthLoadingScreen from "../LoadingScreen";
import { Navigate, Outlet, useMatches } from "react-router";
import type { RouteHandle, UserRole } from "../Types/router/RouteType";
const ROLE_ROUTE_MAP: Record<UserRole, string> = {
  admin: "/admin",
  worker: "/worker",
  client: "/client",
};
export default function ProtectedRoute() {
  const matches = useMatches();

  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [hasSession, setHasSession] = useState(false);
  const [userId, setUserId] = useState<string | undefined>(undefined);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      const session = !error ? data.session : null;
      setHasSession(Boolean(session?.access_token));
      setUserId(session?.user?.id);
      setIsCheckingSession(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const {
    data: userRole,
    isLoading: isRoleLoading,
    isError: isRoleError,
  } = useUserRole(hasSession, userId);
  if (isCheckingSession) {
    return <AuthLoadingScreen />;
  }

  if (!hasSession) {
    return <Navigate to="/login" replace />;
  }

  if (isRoleLoading) {
    return <AuthLoadingScreen />;
  }

  if (isRoleError || !userRole) {
    return <Navigate to="/login" replace />;
  }

  const allowedRoles =
    [...matches]
      .reverse()
      .map((item) => (item.handle as RouteHandle | undefined)?.roles)
      .find((roles) => Array.isArray(roles) && roles.length > 0) ?? [];
  if (userRole !== undefined) {
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
      return <Navigate to={ROLE_ROUTE_MAP[userRole]} replace />;
    }
  }
  return <Outlet />;
}
