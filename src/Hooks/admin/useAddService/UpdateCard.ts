import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";
import { sendUpdatedServiceToServer } from "../../../services/admin/AddService/UpataCard";

export const useUpdate = () => {
  const queryClient = useQueryClient();

  const getServiceFromCache = (itemId: string): ServiceItem | undefined => {
    const cachedServices = queryClient.getQueryData<ServiceItem[]>(["service"]);
    return cachedServices?.find((item) => String(item.id) === String(itemId));
  };

  const updateMutation = useMutation({
    mutationFn: async (payload: {
      id: string | number;
      data: Partial<ServiceItem>;
    }) => {
      return sendUpdatedServiceToServer(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service"] });
    },
  });

  return {
    getServiceFromCache,
    updateService: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
  };
};