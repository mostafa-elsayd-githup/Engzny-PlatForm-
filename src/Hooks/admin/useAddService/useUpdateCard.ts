import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";
import { sendUpdatedServiceToServer } from "../../../services/admin/AddService/UpataCard";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useUpdate = () => {
  const queryClient = useQueryClient();

  const getServiceFromCache = (itemId: string): ServiceItem | undefined => {
    const cachedServices = queryClient.getQueryData<ServiceItem[]>([
      "services",
    ]);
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
      successMessage(
        "تم تعديل الخدمه",
        createElement(CircleCheckBig, { className: "w-4 h-4" }),
      );
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
    onError: (err) => {
      ErrorMessage(
        getFriendlyErrorMessage(err),
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });

  return {
    getServiceFromCache,
    updateService: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
  };
};
