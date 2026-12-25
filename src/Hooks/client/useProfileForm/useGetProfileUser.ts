import { useQuery } from "@tanstack/react-query";
import { getProfile_user } from "../../../services/client/profilePage/getProfileUser";
import type { profileInterface } from "../../../Types/cliient/profileInterface";

const DAY_IN_MS = 1000 * 60 * 60 * 24;

export const useProfileUser = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: (): Promise<profileInterface> => getProfile_user(),
    staleTime: 7 * DAY_IN_MS,
    gcTime: 14 * DAY_IN_MS,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
