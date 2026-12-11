import { useMutation, useQueryClient } from "@tanstack/react-query";
import { onSubmitService } from "../../../services/admin/AddService/AddNewService";
import type { AddServiceFormType } from "../../../Types/admin/AddServiceFormType";
import successMessage from "../../../utils/ToastMessage/SuccessMessage";
import { createElement } from "react";
import { CircleCheckBig, CircleExclamationPoint } from "lucide-react";
import ErrorMessage from "../../../utils/ToastMessage/ErrorMessage";
import { getFriendlyErrorMessage } from "../../../utils/apiErrorHandler";

export const useOnSubmitService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (serviceData: AddServiceFormType) =>
      onSubmitService(serviceData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service"] });

      successMessage(
        "تم اضافه المهمه",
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
