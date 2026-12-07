import {
  Award,
  BriefcaseBusiness,
  FileText,
  ShieldCheck,
  UserRound,
} from "lucide-react";

export const WHATSAPP_NUMBER = "201101260255";

export const BENEFITS = [
  {
    title: "اعرض خدماتك بسهولة",
    description: "أضف خدماتك وتخصصاتك واجعل العملاء يتعرفون على مهاراتك.",
    icon: BriefcaseBusiness,
    iconColor: "var(--BrandEmerald-Color)",
  },
  {
    title: "وصل لعملاء جدد",
    description: "وسّع دائرة عملائك واعرض خبراتك للأشخاص المهتمين بخدماتك.",
    icon: UserRound,
    iconColor: "var(--iconList-color)",
  },
  {
    title: "ملف شخصي خاص بك",
    description: "أنشئ ملفك الشخصي واعرض معلوماتك وتخصصك للعملاء.",
    icon: ShieldCheck,
    iconColor: "var(--iconRate-color)",
  },
];

export const REQUIREMENTS = [
  {
    title: "الأوراق المطلوبة",
    details:
      "صورة بطاقة الرقم القومي سارية وأي مستندات أو شهادات مهنية داعمة للتخصص.",
    icon: FileText,
    iconColor: "var(--iconList-color)",
  },
  {
    title: "الخبرة والكفاءة",
    details:
      "خبرة عملية واضحة في التخصص والالتزام بالمواعيد وجودة التنفيذ مع العملاء.",
    icon: Award,
    iconColor: "var(--iconRate-color)",
  },
];
