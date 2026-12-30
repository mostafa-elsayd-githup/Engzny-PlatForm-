import { supabase } from "../../../supabase/supabaseClient";

export const getActiveWorkersCount = async (): Promise<number> => {
  const cutoff = new Date(Date.now() - 5 * 60 * 1000).toISOString();

  const { count, error } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "worker")
    .eq("is_online", true)
    .gte("last_seen_at", cutoff);

  if (error) {
    throw new Error("تعذر جلب عدد الفنيين النشطين");
  }  
  return count ?? 0;
};
