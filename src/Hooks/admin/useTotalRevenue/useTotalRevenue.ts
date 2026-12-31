import { useQuery } from "@tanstack/react-query";
import { getRevenue } from "../../../services/admin/TotalRevenue/getTotalRevenue";

export const useAdminRevenue = () => {
  return useQuery({
    queryKey: ["adminRevenue"],
    queryFn: () => getRevenue(),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
