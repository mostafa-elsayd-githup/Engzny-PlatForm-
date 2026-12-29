import { supabase } from "../../../supabase/supabaseClient";
export const getUser = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw new Error("عليك تسجيل الدخول اولا");
  }
  if (user) {
    const { data: userName, error: userError } = await supabase
      .from("workerProfiles")
      .select("fullName")
      .eq("user_id", user.id)
      .single();
    if (userError) {
      throw new Error(userError.message || "تعذر جلب بيانات الفني");
    }

    if (!userName?.fullName) {
      throw new Error("لم يتم العثور على اسم الفني");
    }
    return { userName: userName?.fullName, userId: user.id };
  }
};
export const updateOrder = async (orderId: string) => {

  const workerDate = await getUser();
  const { error } = await supabase
    .from("orders")
    .update({
      worker_id: workerDate?.userId,
      workerName: workerDate?.userName,
      status: "in_progress",
    })
    .eq("id", orderId)
    .single();
  if (error) throw new Error(error.message || "تعذر تحديث حالة الطلب");
};
