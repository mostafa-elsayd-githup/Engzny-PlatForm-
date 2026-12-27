import type { OrderStatus } from "../Types/cliient/orderFormInterFace";

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "قيد الانتظار",
  in_progress: "جاري التنفيذ",
  completed: "مكتمل",
  cancelled: "ملغى",
};

export const getStatusLabel = (status: OrderStatus): string => {
  return STATUS_LABELS[status];
};