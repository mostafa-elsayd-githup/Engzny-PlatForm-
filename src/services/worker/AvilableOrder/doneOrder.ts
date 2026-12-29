import { supabase } from "../../../supabase/supabaseClient";

const workerCompletedCount = async (workerId: string) => {
  const { data: completedCount, error } = await supabase
    .from("workerProfiles")
    .select("completed_count")
    .eq("user_id", workerId)
    .single();
  if (error || !completedCount) {
    throw new Error("حدثت مشكلة أثناء جلب بيانات الفني");
  }
  const nextCount = Number(completedCount.completed_count ?? 0) + 1;

  const { error: updateError } = await supabase
    .from("workerProfiles")
    .update({ completed_count: nextCount })
    .eq("user_id", workerId);
  if (updateError) throw new Error("حدثحخطا اثناء اتمام العمليه");
};

export const doneOrder = async (orderId: string) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("يجب تسجل دخول اولا");

  const { data: orderStatus, error } = await supabase
    .from("orders")
    .select("status, worker_id")
    .eq("id", orderId)
    .single();

  if (error || !orderStatus) {
    throw new Error("الخدمة غير موجودة أو حدثت مشكلة");
  }
  if (orderStatus.worker_id !== user.id) {
    throw new Error("هذه المهمة غير مسندة إليك");
  }
  if (orderStatus.status === "completed") {
    throw new Error("الخدمة تم الانتهاء منها مسبقاً");
  }
  if (orderStatus.status !== "in_progress") {
    throw new Error("لا يمكن إتمام مهمة ليست قيد التنفيذ");
  }

  const { error: updateOrderError } = await supabase
    .from("orders")
    .update({ status: "completed" })
    .eq("id", orderId);
  if (updateOrderError) {
    throw new Error(updateOrderError.message);
  }

  await workerCompletedCount(user.id);
};
