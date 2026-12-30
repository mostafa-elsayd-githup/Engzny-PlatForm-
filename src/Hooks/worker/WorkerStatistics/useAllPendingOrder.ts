import { useQuery } from "@tanstack/react-query";
import { getAllPendingOrder } from "../../../services/worker/WorkerStatistics/getAllPendingOrder";

export const useAllPendingOrder = () => {
  return useQuery({
    queryKey: ["ordercount"],
    queryFn: () => getAllPendingOrder(),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
