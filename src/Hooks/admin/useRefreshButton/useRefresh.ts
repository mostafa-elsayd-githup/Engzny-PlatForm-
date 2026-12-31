import type { QueryClient } from "@tanstack/react-query";

export const handleRefreshStats = async (queryClient: QueryClient) => {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["activeuser"] }),
    queryClient.invalidateQueries({ queryKey: ["ordercount"] }),
    queryClient.invalidateQueries({ queryKey: ["adminRevenue"] }),
  ]);
};
