import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteApplicant } from "../../../services/admin/getApplicants/deleteApplicant";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useDeleteApplicant = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteApplicant(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["application"] });
      successMessage(
        "تم حذف الحساب",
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
