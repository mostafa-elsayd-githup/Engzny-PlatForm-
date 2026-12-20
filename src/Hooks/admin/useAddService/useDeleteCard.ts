import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleted } from "../../../services/admin/AddService/DeleteCard";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { CircleCheck, CircleExclamationPoint } from "lucide-react";
import { createElement } from "react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useDeleteCard = () => {
  const QueryClient = useQueryClient();
  return useMutation({
    mutationFn: (itemId: string) => deleted(itemId),
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["services"] });
      successMessage(
        "تم الحذف الخدمه",
        createElement(CircleCheck, { className: "w-4 h-4" }),
      );
    },
    onError: (err) => {
      ErrorMessage(
        getFriendlyErrorMessage(err),
        createElement(CircleExclamationPoint, { className: "w-5 h-5" }),
      );
    },
  });
};
