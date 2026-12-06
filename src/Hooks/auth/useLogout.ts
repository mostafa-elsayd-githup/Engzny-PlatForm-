import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { LogoutBtn } from "../../services/auth/Logout";
import successMessage from "../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { LogOut, X } from "lucide-react";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";

export const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: () => LogoutBtn(),
    onSuccess: () => {
      successMessage(
        "تم تسجيل الخروج",
        createElement(LogOut, { className: "h-5 w-5" }),
      );
    },
    onError: (error) => {
      const message = getFriendlyErrorMessage(error);
      ErrorMessage(message, createElement(X, { className: "h-5 w-5" }));
    },
    onSettled: () => {
      queryClient.removeQueries({ queryKey: ["auth"] });
      navigate("/login", { replace: true });
    },
  });
};
