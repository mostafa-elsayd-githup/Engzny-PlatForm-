import z from "zod";
import {
  hasMeaningfulText,
  isOnlyDigits,
} from "../../utils/client/orderValidation";

export const createOrderSchema = z.object({
  address: z
    .string()
    .trim()
    .min(10, "يرجى إدخال عنوان تفصيلي واضح (المحافظة - المدينة - الشارع)")
    .max(150, "العنوان طويل جداً")
    .refine((val) => !isOnlyDigits(val), "العنوان لا يمكن أن يكون أرقاماً فقط")
    .refine(
      (val) => hasMeaningfulText(val, 5),
      "يرجى إدخال عنوان واضح يحتوي على حروف",
    ),
  phone: z
    .string()
    .trim()
    .min(1, "رقم الهاتف مطلوب")
    .regex(/^01[0125][0-9]{8}$/, "يرجى إدخال رقم هاتف مصري صحيح")
    .refine((val) => !/^(\d)\1{6,}$/.test(val), "رقم الهاتف غير صحيح"),
  visitSlot: z
    .string()
    .trim()
    .min(1, "يرجى اختيار موعد الزيارة")
    .refine((val) => hasMeaningfulText(val, 3), "يرجى كتابة موعد زيارة واضح"),
  notes: z
    .string()
    .trim()
    .max(500, "وصف المشكلة طويل جداً")
    .refine(
      (val) => !val || !isOnlyDigits(val),
      "وصف المشكلة لا يمكن أن يكون أرقاماً فقط",
    ),
  itemId: z.string().optional(),
});
