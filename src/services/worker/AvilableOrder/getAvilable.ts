import { supabase } from "../../../supabase/supabaseClient";
import type { OrderFormValues } from "../../../Types/cliient/orderFormInterFace";
export const getSpecialty = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error(authError?.message ?? "عليك تسجيل الدخول أولا");
  }
  if (user) {
    const { data: workerProfile, error: workerError } = await supabase
      .from("workerProfiles")
      .select("specialty")
      .eq("user_id", user.id)
      .single();
    if (workerError) throw new Error(workerError.message);
    if (!workerProfile?.specialty) throw new Error("لم يتم تحديد تخصص الفني");
    return workerProfile as { specialty: string };
  }
};
export const getAvilable = async (): Promise<OrderFormValues[]> => {
  const workerSpecialty = (await getSpecialty())?.specialty;

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("category", workerSpecialty)
    .eq("status", "pending")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};
