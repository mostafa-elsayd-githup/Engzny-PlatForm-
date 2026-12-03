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
export interface WorkerFormInputType {
  lable: string;
  icon: LucideIcon;
  placeholder: string;
}
