import { supabase } from "../../../supabase/supabaseClient";
import type { ServiceItem } from "../../../Types/admin/AddServiceFormType";

export const sendUpdatedServiceToServer = async ({
  id,
  data,
}: {
  id: string | number;
  data: Partial<ServiceItem>;
}) => {
  const res = await supabase
    .from("services")
    .update(data)
    .eq("id", id)
    .select("*")
    .single();
  return res.data;
};
