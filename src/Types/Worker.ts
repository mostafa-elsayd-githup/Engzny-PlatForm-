import type { LucideIcon } from "lucide-react";

export interface WorkerSignupWithTokenPayload extends WorkerRegisterPayload {
  inviteToken: string;
}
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
  email: string;
  password: string;
  specialty: string;
  city: string;
}
export interface wahtappForm {
  fullName: string;
  age: string;
  phone: string;
  specialty: string;
  city: string;
}
export interface WorkerRegisterPayload extends WorkerFormType {
  role: "worker";
  is_verified: boolean;
  bio?: string;
  active: boolean;
  inviteToken:string
}
export interface WorkerFormInputType {
  lable: string;
  icon: LucideIcon;
  placeholder: string;
  inputNmae: keyof WorkerFormType;
  inputType: "text" | "email" | "password";
  htmlFor: "provider-name" | "provider-email" | "provider-password";
}
