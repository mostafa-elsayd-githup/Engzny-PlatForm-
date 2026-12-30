import { useQuery } from "@tanstack/react-query";
import { totalRevenue } from "../../../services/worker/WorkerStatistics/totalRevenue";

export const useTotalRevenue = () => {
  return useQuery({
    queryKey: ["revenues"],
    queryFn: () => totalRevenue(),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
