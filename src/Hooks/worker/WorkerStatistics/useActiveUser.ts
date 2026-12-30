import { useQuery } from "@tanstack/react-query";
import { getActiveWorkersCount } from "../../../services/worker/WorkerStatistics/getActiveUser";

export const useActiveUser = () => {
  return useQuery({
    queryKey: ["activeuser"],
    queryFn: () => getActiveWorkersCount(),
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 2,
  });
};
