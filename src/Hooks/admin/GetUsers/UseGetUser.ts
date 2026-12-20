import { useQuery } from "@tanstack/react-query";
import { users } from "../../../services/admin/getUser/getUser";

export const useGetUser = () => {
  return useQuery({
    queryKey: ["workersProfile"],
    queryFn: users,
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
