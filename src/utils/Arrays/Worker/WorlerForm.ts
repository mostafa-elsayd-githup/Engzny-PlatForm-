import {
  LockKeyhole,
  Mail,
  UserRound,
  KeyRound,
  ShieldCheck,
  UserCheck,
  CalendarDays,
  PhoneCallIcon,
} from "lucide-react";
import type { WorkerFormInputType } from "../../../Types/Worker";

export const FormInput: WorkerFormInputType[] = [
  {
    lable: "الاسم كامل",
    icon: UserRound,
    placeholder: "مصطفى السيد مصطفى",
    inputNmae: "fullName",
    inputType: "text",
    htmlFor: "provider-name",
  },
  {
    lable: "السن",
    icon: CalendarDays,
    placeholder: "20",
    inputNmae: "age",
    inputType: "text",
    htmlFor: "provider-age",
  },
  {
    lable: "التلفون المحول",
    icon: PhoneCallIcon,
    placeholder: "*********01",
    inputNmae: "phone",
    inputType: "text",
    htmlFor: "provider-phone",
  },
  {
    lable: " البريد الإلكتروني",
    icon: Mail,
    placeholder: "mostafa@email.com",
    inputNmae: "email",
    inputType: "email",
    htmlFor: "provider-email",
  },
  {
    lable: "كلمة المرور",
    icon: LockKeyhole,
    placeholder: "**************",
    inputNmae: "password",
    inputType: "password",
    htmlFor: "provider-password",
  },
];

export const REGISTER_STEPS = [
  {
    title: "تأكيد رمز الدعوة",
    description:
      "يتم التحقق تلقائياً من صلاحية رابط الدعوة المرتبط بطلبك المقبول قبل إنشاء الحساب.",
    icon: KeyRound,
    iconColor: "var(--BrandEmerald-Color)",
  },
  {
    title: "إنشاء حساب مقدم الخدمة",
    description:
      "أدخل بريدك الإلكتروني وكلمة المرور وبيانات ملفك الشخصي لتفعيل حسابك على المنصة.",
    icon: UserCheck,
    iconColor: "var(--iconList-color)",
  },
  {
    title: "بدء استقبال الطلبات",
    description:
      "بمجرد إتمام التسجيل يتم تفعيل ملفك وربطه بدعوتك لبدء الظهور أمام العملاء.",
    icon: ShieldCheck,
    iconColor: "var(--iconRate-color)",
  },
];

export const QUICK_NOTES = [
  "رابط الدعوة يُستخدم لمرة واحدة فقط ويُغلق تلقائياً بعد إتمام التسجيل.",
  "استخدم نفس البيانات الأساسية التي تم اعتمادها أثناء المقابلة والمراجعة.",
  "في حال ظهور رسالة أن الرابط غير صالح أو مستخدم، تواصل مع فريق الدعم.",
];
