import type { Control, FieldError } from "react-hook-form";

export interface profileInterface {
  fullName: string;
  phone: string;
  whatsApp: string;
  city: string;
  address: string;
  building_details: string;
}
type ProfileFieldKey = keyof profileInterface;

export interface FieldFeedbackProps {
  control: Control<profileInterface>;
  name: ProfileFieldKey;
  error?: FieldError;
}
export interface ProfileFieldHints {
  fullName?: string;
  phone?: string;
  whatsApp?: string;
  city?: string;
  address?: string;
  building_details?: string;
}
export interface dirtyFieldsInterFace {
  fullName?: boolean;
  phone?: boolean;
  whatsApp?: boolean;
  city?: boolean;
  address?: boolean;
  building_details?: boolean;
}
