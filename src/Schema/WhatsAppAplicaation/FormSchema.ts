import z from "zod";

export const ApplicationForm = z.object({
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
  age: z
    .string()
    .trim()
    .min(1, "العمر مطلوب")
    .regex(/^\d+$/, "العمر يجب أن يحتوي على أرقام فقط")
    .refine((val) => Number(val) >= 20, {
      message: "السن يجب ألا يقل عن 20 سنة",
    }),
  phone: z
    .string()
    .trim()
    .min(10, "الرقم مطلوب")
    .regex(/^\d+$/, "الرقم يجب أن يحتوي على أرقام فقط")
    .regex(/^01\d{9}$/, "رقم الموبايل يجب أن يكون 11 رقماً ويبدأ بـ 01")
    .refine((val) => Number(val.length) >= 11, {
      message: "الرقم يجب ألا يقل عن 11 رقم",
    })
    .refine((val) => Number(val.length) <= 11, {
      message: "الرقم يجب ألا يزيد عن 11 رقم",
    }),
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("صيغة البريد الإلكتروني غير صحيحة"),
  specialty: z
    .string()
    .trim()
    .min(1, "التخصص مطلوب")
    .min(2, "التخصص يجب ألا يقل عن حرفين")
    .max(60, "التخصص طويل جداً"),
  city: z
    .string()
    .trim()
    .min(1, "المحافظة / المدينة مطلوبة")
    .min(2, "اسم المدينة يجب ألا يقل عن حرفين")
    .max(60, "اسم المدينة طويل جداً"),
});
