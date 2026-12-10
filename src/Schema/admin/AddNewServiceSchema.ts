import { z } from "zod";
export const SERVICE_CATEGORIES = [
  "تكييفات",
  "كهرباء",
  "سباكة",
  "نجارة وألوميتال",
  "أجهزة منزلية",
] as const;
export const AddServiceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "عنوان الخدمة يجب ألا يقل عن 3 أحرف")
    .max(80, "عنوان الخدمة طويل جداً"),
  category: z.enum(SERVICE_CATEGORIES, {
    message: "يرجى اختيار تخصص صحيح من القائمة",
  }),
  price: z.string().min(1, "السعر الأساسي يجب أن يكون أكبر من 0"),
  short_description: z
    .string()
    .trim()
    .min(5, "الوصف المختصر مطلوب")
    .max(160, "الوصف المختصر طويل جداً")
    .or(z.literal("")),
  about_service: z.string().min(1, "اضف وصف للخدمه"),
});
