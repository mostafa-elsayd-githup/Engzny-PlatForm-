import { supabase } from "../../../supabase/supabaseClient";

export const getAllPendingOrder = async () => {

  const { count, error } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

    if (error) throw new Error("حدث خطاء اثناء التعميل, اعد الحاوله");
    
  return count ?? 0;
};
