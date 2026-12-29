import { supabase } from "../../../supabase/supabaseClient";
import type { OrderFormValues } from "../../../Types/cliient/orderFormInterFace";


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

export const orderispending = async (): Promise<OrderFormValues[]> => {
  const userId = await getUser();

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("worker_id", userId)
    .eq("status", "in_progress");

  if (error) {
    throw new Error("حدث خطأ أثناء جلب المهام، أعد المحاولة");
  }

  return data;
};
