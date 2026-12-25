import z from "zod";
import {
  hasMeaningfulText,
  isOnlyDigits,
} from "../../utils/client/profileForm";


const EGYPT_MOBILE_REGEX = /^01[0125]\d{8}$/;

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "الاسم الكامل مطلوب")
    .min(3, "الاسم يجب ألا يقل عن 3 أحرف")
    .max(50, "الاسم طويل جداً")
    .regex(
      /^[\u0600-\u06FFa-zA-Z\s]+$/,
      "الاسم يجب أن يحتوي على حروف فقط بدون أرقام أو رموز",
    ),
  phone: z
    .string()
    .trim()
    .regex(/^\d+$/, "رقم الهاتف يجب أن يحتوي على أرقام فقط")
    .length(11, "رقم الهاتف يجب أن يكون 11 رقماً")
    .regex(EGYPT_MOBILE_REGEX, "يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015"),
  whatsApp: z
    .string()
    .trim()
    .regex(/^\d+$/, "رقم واتساب يجب أن يحتوي على أرقام فقط")
    .length(11, "رقم واتساب يجب أن يكون 11 رقماً")
    .regex(EGYPT_MOBILE_REGEX, "يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015"),
  city: z
    .string()
    .trim()
    .min(2, "اسم المدينة يجب ألا يقل عن حرفين")
    .max(60, "اسم المدينة طويل جداً")
    .refine(
      (val) => !isOnlyDigits(val),
      "اسم المدينة لا يمكن أن يكون أرقاماً فقط",
    )
    .refine((val) => hasMeaningfulText(val, 2), "يرجى إدخال اسم مدينة واضح"),
  address: z
    .string()
    .trim()
    .min(8, "يرجى إدخال عنوان تفصيلي واضح")
    .max(150, "العنوان طويل جداً")
    .refine((val) => !isOnlyDigits(val), "العنوان لا يمكن أن يكون أرقاماً فقط")
    .refine(
      (val) => hasMeaningfulText(val, 5),
      "يرجى إدخال عنوان واضح يحتوي على حروف",
    ),
  building_details: z
    .string()
    .trim()
    .min(6, "يرجى إدخال تفاصيل العقار أو علامة مميزة")
    .max(150, "التفاصيل طويلة جداً")
    .refine(
      (val) => !isOnlyDigits(val),
      "تفاصيل العقار لا يمكن أن تكون أرقاماً فقط",
    )
    .refine((val) => hasMeaningfulText(val, 3), "يرجى كتابة تفاصيل واضحة"),
});
