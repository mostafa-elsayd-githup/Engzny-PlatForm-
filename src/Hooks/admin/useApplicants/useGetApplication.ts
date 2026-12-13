import { useQuery } from "@tanstack/react-query";
import { getApplication } from "../../../services/admin/getApplicants/getApplication";

export const useGetApplication = () => {
  return useQuery({
    queryKey: ["application"],
    queryFn: getApplication,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
  });
};
