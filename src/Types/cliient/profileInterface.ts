import type { Control, FieldError, Path } from "react-hook-form";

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
export interface orderInterface {
  address: string;
  phone: string;
  visitSlot: string;
  notes: string;
}

export type OrderFieldKey = keyof orderInterface;

export interface orderFeedbackProps {
  control: Control<orderInterface>;
  name: Path<orderInterface>;
  error?: FieldError;
}
