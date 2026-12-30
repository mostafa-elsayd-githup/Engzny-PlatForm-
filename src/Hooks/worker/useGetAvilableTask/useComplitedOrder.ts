import { useMutation, useQueryClient } from "@tanstack/react-query";
import { doneOrder } from "../../../services/worker/AvilableOrder/doneOrder";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { createElement } from "react";
import { CircleExclamationPoint } from "lucide-react";

export const useComplitedOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (orderId: string) => doneOrder(orderId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingorder"] });
      queryClient.invalidateQueries({ queryKey: ["revenues"] });
    },

    onError: (error) => {
      ErrorMessage(
        error.message,
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });
};
