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
export const STATUS_FILTER_MAP: Record<string, string | null> = {
  "الكل": null,
  "قيد الانتظار": "pending",
  "جارى التنفيذ": "in_progress",
  "مكتمل": "completed",
  "ملغى": "cancelled",
};
