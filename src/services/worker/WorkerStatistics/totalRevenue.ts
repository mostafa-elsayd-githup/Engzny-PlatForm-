import { supabase } from "../../../supabase/supabaseClient";

const getUser = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error(authError?.message ?? "عليك تسجيل الدخول أولا");
  }
  return user.id;
};
export const totalRevenue = async () => {
  const userId = await getUser();
  const { data, error } = await supabase
    .from("orders")
    .select("price")
    .eq("worker_id", userId)
    .eq("status", "completed");
  if (error) throw new Error("حدث خطاء اثناء التحميل , اعد المحاوله");
  return data;
};
