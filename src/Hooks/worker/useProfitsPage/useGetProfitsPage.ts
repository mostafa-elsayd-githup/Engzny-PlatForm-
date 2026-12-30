import { useQuery } from "@tanstack/react-query";
import { complitedOrders } from "../../../services/worker/ProfitPage/getComplitedOrdars";

export const useProfitsPage = () => {
  return useQuery({
    queryKey: ["profitspage"],
    queryFn: () => complitedOrders(),
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
