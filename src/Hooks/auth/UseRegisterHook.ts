import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createElement } from "react";
import { AlertCircle, UserCheck } from "lucide-react";
import { sginUp } from "../../services/auth/SignUp";
import type { registerInputs } from "../../Types/authFormInputs";
import successMessage from "../../utils/ToastMessage/SuccessMessage";
import { useNavigate } from "react-router";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";

const ROLE_ROUTES: Record<string, string> = {
  worker: "/worker",
  client: "/client",
};

export const useRegisterHook = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: registerInputs) => sginUp(data),

    onSuccess: (role) => {
      if (role) {
        successMessage(
          "تم إنشاء الحساب بنجاح",
          createElement(UserCheck, { className: "h-5 w-5" }),
        );
        queryClient.setQueryData(["auth", "role"], role);
      }
      navigate(ROLE_ROUTES[role] ?? "/client", { replace: true });
    },

    onError: (error) => {
      const message = getFriendlyErrorMessage(error);
      ErrorMessage(
        message,
        createElement(AlertCircle, { className: "h-5 w-5" }),
      );
    },
  });
};
