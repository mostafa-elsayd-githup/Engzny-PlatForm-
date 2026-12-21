import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeUserProfile } from "../../../services/admin/getApplicants/activeApplicant";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";

export const useActiveAcount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => activeUserProfile(userId),
    onSuccess: () => {
      successMessage(
        "تم تفعيل الحساب",
        createElement(CircleCheckBig, { className: "w-4 h-4" }),
      );
      queryClient.invalidateQueries({ queryKey: ["application"] });
    },
    onError: (err) => {
      ErrorMessage(
        getFriendlyErrorMessage(err),
        createElement(CircleExclamationPoint, { className: "w-4 h-4" }),
      );
    },
  });
};
