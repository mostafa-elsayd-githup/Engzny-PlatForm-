import type { ApiError } from "../Types/authType";

export const ERROR_MESSAGES_MAP: Record<number, string> = {
  400: "البيانات المدخلة غير صالحة، يرجى التحقق والمحاولة مرة أخرى",
  401: "غير مصرح لك، يرجى تسجيل الدخول مرة أخرى",
  403: "عذراً، لا تملك الصلاحية للقيام بهذا الإجراء",
  404: "الخدمة المطلوبة غير موجودة حالياً",
  409: "هذا السجل أو البريد الإلكتروني موجود بالفعل",
  422: "البيانات المدخلة غير صالحة أو مسجلة مسبقاً",
  429: "لقد تجاوزت الحد المسموح من المحاولات، يرجى الانتظار قليلاً",
  500: "حدث خطأ في الخادم الداخلي، نحن نعمل على إصلاحه",
  502: "بوابة غير صالحة أو مشكلة مؤقتة في الشبكة",
  503: "الخدمة غير متاحة حالياً، يرجى المحاولة لاحقاً",
};

export const getFriendlyErrorMessage = (error: ApiError): string => {
  if (!error?.status && error?.message) {
    return error.message;
  }
  const statusCode = Number(error?.status || 400);
  return (
    ERROR_MESSAGES_MAP[statusCode] ||
    error?.message ||
    "حدث خطأ غير متوقع، يرجى المحاولة لاحقاً"
  );
};
