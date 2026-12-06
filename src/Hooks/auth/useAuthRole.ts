import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";
import type { UserRole } from "../../Types/router/RouteType";

const TOKEN_KEY = "Engzny_hub_access_token";

interface ProfileRoleRow {
  role?: UserRole | null;
}
const VALID_ROLES: UserRole[] = ["admin", "worker", "client"];


const normalizeRole = (role: unknown): UserRole | null => {
  if (typeof role === "string" && VALID_ROLES.includes(role as UserRole)) {
    return role as UserRole;
  }
  return null;
};

const fetchCurrentUserRole = async (token: string): Promise<UserRole | null> => {
  const { data } = await api.get<ProfileRoleRow | ProfileRoleRow[] | null>(
    "/profiles",
    {
      params: {
        select: "role",
        limit: 1,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  const profile = Array.isArray(data) ? data[0] : data;
  return normalizeRole(profile?.role);
};

export const useAuthRole = () => {
  const token = localStorage.getItem(TOKEN_KEY);

  return useQuery<UserRole | null>({
    queryKey: ["auth", "role"],
    queryFn: () => fetchCurrentUserRole(token!),
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};