import { supabase } from "../../../supabase/supabaseClient";
import type { wahtappForm } from "../../../Types/Worker";

export const WhatsAppForm = async (formData: wahtappForm) => {
  const { data } = await supabase.from("workerApplicants").insert({
    ...formData,
    active: false,
    status: "pending",
  });
  return data;
};
