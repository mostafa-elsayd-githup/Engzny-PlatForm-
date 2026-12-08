import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import {
  SginupWorkerForm,
} from "../../services/auth/SginupWorkerForm";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { createElement } from "react";
import { Hand, X } from "lucide-react";
import successMessage from "../../utils/ToastMessage/SuccessMessage";
import type { WorkerSignupWithTokenPayload } from "../../Types/Worker";

export const WORKER_AUTH_QUERY_KEY = ["auth", "current-user"] as const;

export const useSginupWorker = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WorkerSignupWithTokenPayload) => SginupWorkerForm(data),
    onSuccess: (res) => {
      const createdProfile = Array.isArray(res?.profile)
        ? res.profile[0]
        : res?.profile;
      const role = createdProfile?.role ?? "worker";
      const token = res?.token;
      if (token) localStorage.setItem("Engzny_hub_access_token", token);
      queryClient.setQueryData(WORKER_AUTH_QUERY_KEY, {
        role,
        profile: createdProfile,
        accessToken: res?.token,
      });
      successMessage(
        `مرحبا بك ${createdProfile.fullName}`,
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
