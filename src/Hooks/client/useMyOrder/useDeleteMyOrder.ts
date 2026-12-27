import { useMutation, useQueryClient } from "@tanstack/react-query";
import { delete_order } from "../../../services/client/MyOrderPage/deleteOrder";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) => delete_order(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myorders"],
        refetchType: "active",
      });
      successMessage(
        "تم حذف المهمه",
        createElement(CircleCheckBig, { className: "w-4 h-4" }),
      );
    },
    onError: (err) => {
      ErrorMessage(
        getFriendlyErrorMessage(err),
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });
};
