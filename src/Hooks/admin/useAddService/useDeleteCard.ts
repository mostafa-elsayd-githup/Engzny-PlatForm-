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
    mutationFn: (item: string) => deleted(item),
    onSuccess: () => {
      QueryClient.invalidateQueries({ queryKey: ["service"] });
      successMessage(
        "تم الحذف المهمه",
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
