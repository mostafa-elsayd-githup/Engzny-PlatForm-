import { useMutation } from "@tanstack/react-query";
import { WhatsAppForm } from "../../services/worker/workerApplication/WhatsAppForm";
import { WHATSAPP_NUMBER } from "../../utils/Arrays/Worker/JoinAsWorkerArrays";
import { getFriendlyErrorMessage } from "../../utils/apiErrorHandler";
import ErrorMessage from "../../utils/ToastMessage/ErrorMessage";
import { createElement } from "react";
import { X } from "lucide-react";

export const useWhatsAppForm = () => {
  return useMutation({
    mutationFn: (formData: Parameters<typeof WhatsAppForm>[0]) =>
      WhatsAppForm(formData),
    onSuccess: (_responseData, formData) => {
      const message = [
        "مرحباً فريق انجزني، أرغب في التقديم للانضمام كمقدم خدمة:",
        `• الاسم: ${formData.fullName.trim() || "غير محدد"}`,
        `• السن: ${formData.age.trim() || "غير محددة"}`,
        `• الرقم : ${formData.phone.trim() || "غير محددة"}`,
        `• البريد الالكترونى : ${formData.email.trim() || "غير محددة"}`,
        `• التخصص: ${formData.specialty.trim() || "غير محدد"}`,
        `• المدينة: ${formData.city.trim() || "غير محددة"}`,
      ].join("\n");

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    },
    onError: (err) => {
      const message = getFriendlyErrorMessage(err);
      ErrorMessage(message, createElement(X, { className: "h-5 w-5" }));
    },
  });
};
