import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateOrderInput } from "../../../Types/cliient/orderFormInterFace";
import { orderConfirm } from "../../../services/client/ServiceCards/Order_confirm";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useSubmitOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (order: CreateOrderInput) => orderConfirm(order),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myorders"],
        refetchType: "active",
      });
      successMessage(
        "تم تسجيل الطلب",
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
