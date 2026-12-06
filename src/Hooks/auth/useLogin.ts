import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createElement } from "react";
import { AlertCircle, LogIn } from "lucide-react";
import { useNavigate } from "react-router";
import { login } from "../../services/auth/Login";
import successMessage from "../../utils/ToastMessage/SuccessMessage";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";
import type { LoginFormInputs } from "../../Types/authFormInputs";

const ROLE_ROUTES: Record<string, string> = {
  worker: "/worker",
  client: "/client",
  admin: "/admin",
};

export const useLoginHook = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginFormInputs) => login(data),
    onSuccess: (result) => {
      const profile =
        result && Array.isArray(result.profile)
          ? result.profile[0]
          : result?.profile;
      const role = profile?.role;
      if (role) {
        queryClient.setQueryData(["auth", "role"], { role });
      }
      successMessage(
        "تم تسجيل الدخول بنجاح",
        createElement(LogIn, { className: "h-5 w-5" }),
      );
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
