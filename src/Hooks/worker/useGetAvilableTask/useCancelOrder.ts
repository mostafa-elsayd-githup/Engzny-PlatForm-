import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelOrder } from "../../../services/worker/AvilableOrder/cancelOrder";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { createElement } from "react";
import { CircleExclamationPoint } from "lucide-react";

export const useCancelOrder = () => {
  const queryclient = useQueryClient();
  return useMutation({
    mutationFn: (orderId: string) => cancelOrder(orderId),
    
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["pendingorder"] });
    },

    onError: (error) => {
      ErrorMessage(
        error.message,
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });
};
