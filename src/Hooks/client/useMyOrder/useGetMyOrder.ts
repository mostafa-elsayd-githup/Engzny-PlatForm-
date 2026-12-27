import { useQuery } from "@tanstack/react-query";
import { getServiceData } from "../../../services/client/MyOrderPage/getMyOrder";

export const useGetMyOrders = () => {
  return useQuery({
    queryKey: ["myorders"],
    queryFn: () => getServiceData(),
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
