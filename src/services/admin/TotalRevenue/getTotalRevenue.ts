import { supabase } from "../../../supabase/supabaseClient";

export const getRevenue = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select("price")
    .eq("status", "completed");
  if (error) throw new Error("حدث خطاء اثناء التحميل , اعد المحاوله");
  return data;
};
