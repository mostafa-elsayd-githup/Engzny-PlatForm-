import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { checkInviteToken } from "../../services/worker/CheckInviteToken/checkToken";

export const useCheckToken = (
  inviteToken: string,
): UseQueryResult<boolean, Error> => {
  const cleanToken = inviteToken.trim();
  return useQuery({
    queryKey: ["worker-invite-token", cleanToken],
    queryFn: () => checkInviteToken(inviteToken),
    enabled: Boolean(cleanToken),
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });
};
