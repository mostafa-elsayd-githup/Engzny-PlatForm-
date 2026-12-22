import { supabase } from "../../../supabase/supabaseClient";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";

export const getServiceCard = async (): Promise<ServiceItem[]> => {
  const { data, error } = await supabase.from("services").select("*");
  if (error) throw new Error(error.code);
  return data;
};
