import { supabase } from "../../../supabase/supabaseClient";
import type { CompletedOrderRow } from "../../../Types/Worker";
export const getUser = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error("عليك تسجيل الدخول اولا");
  }
  return user.id;
};

export const complitedOrders = async (): Promise<CompletedOrderRow[]> => {
  const userId = await getUser();

  const { data, error } = await supabase
    .from("orders")
    .select("id ,notes, address, price, completed_at")
    .eq("worker_id", userId)
    .eq("status", "completed");
  if (error) throw new Error("لاتوجد مهام للعرض");
  return data;
};
