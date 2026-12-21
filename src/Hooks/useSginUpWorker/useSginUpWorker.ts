import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { createElement } from "react";
import { Hand, X } from "lucide-react";
import successMessage from "../../utils/ToastMessage/SuccessMessage";
import type { WorkerRegisterPayload } from "../../Types/Worker";
import { workerSginUp } from "../../services/auth/SginupWorkerForm";

export const useSginupWorker = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WorkerRegisterPayload) => workerSginUp(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["auth", "role"] });
      successMessage(
        `مرحبا بك ${res?.fullName ?? ""} 
       تم تفعيل الحساب يمكنك تسجيل دخول للمنصه`,
        createElement(Hand, { className: "h-5 w-5" }),
      );
      navigate("/worker", { replace: true });
    },
    onError: (err) => {
      ErrorMessage(
        getFriendlyErrorMessage(err),
        createElement(X, { className: "h-5 w-5" }),
      );
    },
  });
};
