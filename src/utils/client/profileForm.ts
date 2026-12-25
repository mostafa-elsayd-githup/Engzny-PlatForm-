import type { ProfileFieldHints, profileInterface } from "../../Types/cliient/profileInterface";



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
export const validateFullNameLive = (fullName?: string): string | undefined => {
  const value = (fullName ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value) || !hasMeaningfulText(value, 3)) {
    return "اكتب الاسم الكامل بشكل واضح (حروف فقط بدون أرقام).";
  }
  return undefined;
};
export const validatePhoneLive = (phone?: string): string | undefined => {
  const cleaned = (phone ?? "").replace(/\s+/g, "");
  if (!cleaned) return undefined;
  if (!ONLY_DIGITS_REGEX.test(cleaned)) {
    return "رقم الهاتف يجب أن يحتوي على أرقام فقط.";
  }
  if (REPEATED_DIGITS_REGEX.test(cleaned)) {
    return "رقم الهاتف يبدو غير صحيح (أرقام مكررة).";
  }
  if (cleaned.length === 11 && !EGYPT_PHONE_REGEX.test(cleaned)) {
    return "يرجى إدخال رقم موبايل مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015.";
  }
  return undefined;
};

export const validateWhatsAppLive = (whatsApp?: string): string | undefined => {
  const cleaned = (whatsApp ?? "").replace(/\s+/g, "");
  if (!cleaned) return undefined;

  if (!ONLY_DIGITS_REGEX.test(cleaned)) {
    return "رقم واتساب يجب أن يحتوي على أرقام فقط.";
  }
  if (REPEATED_DIGITS_REGEX.test(cleaned)) {
    return "رقم واتساب يبدو غير صحيح (أرقام مكررة).";
  }
  if (cleaned.length === 11 && !EGYPT_PHONE_REGEX.test(cleaned)) {
    return "يرجى إدخال رقم واتساب مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015.";
  }
  return undefined;
};

export const validateCityLive = (city?: string): string | undefined => {
  const value = (city ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value) || !hasMeaningfulText(value, 3)) {
    return "اكتب المحافظة أو المدينة بشكل واضح مثل: المنوفية - الباجور.";
  }
  return undefined;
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

export const validateBuildingDetailsLive = (
  buildingDetails?: string,
): string | undefined => {
  const value = (buildingDetails ?? "").trim();
  if (!value) return undefined;

  if (isOnlyDigits(value)) {
    return "تفاصيل العقار لا يمكن أن تكون أرقاماً فقط؛ أضف الدور أو الشقة أو علامة مميزة.";
  }
  return undefined;
};

export const getLiveProfileHints = (
  values: Partial<profileInterface>,
): ProfileFieldHints => ({
  fullName: validateFullNameLive(values.fullName),
  phone: validatePhoneLive(values.phone),
  whatsApp: validateWhatsAppLive(values.whatsApp),
  city: validateCityLive(values.city),
  address: validateAddressLive(values.address),
  building_details: validateBuildingDetailsLive(values.building_details),
});