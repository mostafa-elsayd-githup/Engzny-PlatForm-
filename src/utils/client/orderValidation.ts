import type { OrderFormValues } from "../../Types/cliient/orderFormInterFace";

export interface OrderFieldHints {
  address?: string;
  phone?: string;
  visitSlot?: string;
  notes?: string;
}

const ONLY_DIGITS_REGEX = /^\d+$/;
const HAS_LETTER_REGEX = /[\p{L}]/u;
const EGYPT_PHONE_REGEX = /^01[0125][0-9]{8}$/;
const REPEATED_DIGITS_REGEX = /^(\d)\1{6,}$/;

export const isOnlyDigits = (value: string): boolean =>
  ONLY_DIGITS_REGEX.test(value.replace(/\s+/g, ""));

export const hasMeaningfulText = (value: string, minLetters = 3): boolean => {
  const normalized = value.trim();
  if (!normalized) return false;
  if (isOnlyDigits(normalized)) return false;

  const letters = normalized.match(/[\p{L}]/gu) ?? [];
  return HAS_LETTER_REGEX.test(normalized) && letters.length >= minLetters;
};

export const validateAddressLive = (address?: string): string | undefined => {
  const value = (address ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value)) {
    return "العنوان لا يمكن أن يكون أرقاماً فقط، اكتب المنطقة والشارع.";
  }
  if (!hasMeaningfulText(value, 5)) {
    return "يرجى كتابة عنوان واضح يحتوي على اسم الشارع أو المنطقة.";
  }
  return undefined;
};

export const validatePhoneLive = (phone?: string): string | undefined => {
  const cleaned = (phone ?? "").replace(/\s+/g, "");
  if (!cleaned) return undefined;

  if (!ONLY_DIGITS_REGEX.test(cleaned)) {
    return "رقم التواصل يجب أن يحتوي على أرقام فقط.";
  }
  if (REPEATED_DIGITS_REGEX.test(cleaned)) {
    return "رقم التواصل يبدو غير صحيح (أرقام مكررة).";
  }
  if (cleaned.length === 11 && !EGYPT_PHONE_REGEX.test(cleaned)) {
    return "يرجى إدخال رقم موبايل مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015.";
  }
  return undefined;
};

export const validateVisitSlotLive = (visitSlot?: string): string | undefined => {
  const value = (visitSlot ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value) || !hasMeaningfulText(value, 3)) {
    return "اكتب موعداً واضحاً مثل: الأربعاء الساعة 4 عصراً.";
  }
  return undefined;
};

export const validateNotesLive = (notes?: string): string | undefined => {
  const value = (notes ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value)) {
    return "وصف المشكلة لا يمكن أن يكون أرقاماً فقط.";
  }
  return undefined;
};

export const getLiveOrderHints = (
  values: Partial<OrderFormValues>
): OrderFieldHints => ({
  address: validateAddressLive(values.address),
  phone: validatePhoneLive(values.phone),
  visitSlot: validateVisitSlotLive(values.visitSlot),
  notes: validateNotesLive(values.notes),
});