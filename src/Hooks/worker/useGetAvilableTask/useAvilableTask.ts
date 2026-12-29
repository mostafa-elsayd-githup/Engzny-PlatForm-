import { useQuery } from "@tanstack/react-query";
import { getAvilable } from "../../../services/worker/AvilableOrder/getAvilable";

export const useAvilbleTask = () => {
  return useQuery({
    queryKey: ["avilbletasks"],
    queryFn: () => getAvilable(),
    staleTime: 1000 * 30,
    gcTime: 1000 * 60 * 5,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
