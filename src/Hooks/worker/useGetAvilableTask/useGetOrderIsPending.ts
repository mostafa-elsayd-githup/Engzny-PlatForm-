import { useQuery } from "@tanstack/react-query";
import { orderispending } from "../../../services/worker/AvilableOrder/getOrderIsPending";

export const usePendingOrder = () => {
  return useQuery({
    queryKey: ["pendingorder"],
    queryFn: () => orderispending(),
    staleTime: 1000 * 30,
    gcTime: 1000 * 60 * 5,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
