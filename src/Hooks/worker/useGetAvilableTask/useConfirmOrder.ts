import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrder } from "../../../services/worker/AvilableOrder/confirmOrder";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import { createElement } from "react";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";

export const useConfirmOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (orderId: string) => updateOrder(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["avilbletasks"] });
      queryClient.invalidateQueries({ queryKey: ["ordercount"] });
      successMessage(
        "تم قبول المهمه",
        createElement(CircleCheckBig, { className: "w-4 h-4" }),
      );
    },
    onError: (error) => {
      ErrorMessage(
        error.message,
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });
};
