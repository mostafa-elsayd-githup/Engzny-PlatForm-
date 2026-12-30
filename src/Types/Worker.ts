import type { LucideIcon } from "lucide-react";

export interface WorkerCardProps {
  name?: string;
  specialty?: string;
  area?: string;
  completedTasks?: number;
  rating?: number;
  status?: "متاح" | "مشغول" | "غير متاح";
  avatarChar?: string;
}
export interface WorkerFormType {
  fullName: string;
  age: number;
  phone: string;
  email: string;
  password: string;
  specialty: string;
  city: string;
}
export interface wahtappForm {
  fullName: string;
  age: string;
  phone: string;
  email: string;
  specialty: string;
  city: string;
}
export interface WorkerRegisterPayload extends WorkerFormType {
  role: "worker";
  status: "pending" | "approved";
  is_available: boolean;
  bio?: string;
  active: boolean;
  token: string;
}
export interface WorkerFormInputType {
  lable: string;
  icon: LucideIcon;
  placeholder: string;
  inputNmae: keyof WorkerFormType;
  inputType: "text" | "email" | "password";
  htmlFor:
    | "provider-name"
    | "provider-email"
    | "provider-password"
    | "provider-age"
    | "provider-phone";
}
export interface WorkerOrderCardProps {
  id: string;
  number: number;
  address: string;
  phone: string;
  visitSlot: string;
  creatTime: string;
  category: string;
  completed_at: string;
  notes: string;
  price: string;
  onAccept?: (id: string) => void;
  onCancel?: (id: string) => void;
  cancelLoader: boolean;
  complitedLoader: boolean;
}
export type CompletedOrderRow = Pick<
  WorkerOrderCardProps,
  "id" | "notes" | "address" | "price" | "completed_at"
>;
