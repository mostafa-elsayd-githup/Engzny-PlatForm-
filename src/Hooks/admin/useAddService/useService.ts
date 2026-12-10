import { useQuery } from "@tanstack/react-query";
import { getService } from "../../../services/admin/AddService/AddNewService";

export const useService = () => {
  return useQuery({
    queryKey: ["service"],
    queryFn: getService,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,

  });
};
