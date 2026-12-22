import { useQuery } from "@tanstack/react-query";
import { getServiceCard } from "../../../services/client/ServiceCards/GetServiceCard";

export const useGetService = () => {
  return useQuery({
    queryFn: () => getServiceCard(),
    queryKey: ["servicesCards"],
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
