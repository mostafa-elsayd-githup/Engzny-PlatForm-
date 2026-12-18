import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../supabase/supabaseClient";
import type { UserRole } from "../../Types/router/RouteType";

function useUserRole(hasSession: boolean, userId?: string) {
  return useQuery({
    queryKey: ["auth", "role"],
    enabled: hasSession && Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId!)
        .single();

      if (error || !data?.role) {
        throw new Error("Failed to load user role");
      }

      return data.role as UserRole;
    },
    staleTime: 5 * 60 * 1000,
  });
}
export default useUserRole