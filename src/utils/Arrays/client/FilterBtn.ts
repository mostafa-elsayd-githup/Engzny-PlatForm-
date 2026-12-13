export const buttonsList: string[] = [
  "الكل",
  "قيد الانتظار",
  "جارى التنفيذ",
  "مكتمل",
  "ملغى",
];
interface btnType {
  text: string;
  filtring: true | false | "all";
}
export const btnList: btnType[] = [
  { text: "الكل", filtring: "all" },
  { text: "مفعّل", filtring: true },
  { text: "غير مفعّل", filtring: false },
];
