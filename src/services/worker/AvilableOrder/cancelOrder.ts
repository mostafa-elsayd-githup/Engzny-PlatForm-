import { supabase } from "../../../supabase/supabaseClient";

export const cancelOrder = async (orderId: string) => {
  const { error } = await supabase
    .from("orders")
    .update({
      worker_id: null,
      workerName: null,
      status: "pending",
    })
    .eq("id", orderId)
    .single();
  if (error) throw new Error(error.message || "تعذر تحديث حالة الطلب");
};
