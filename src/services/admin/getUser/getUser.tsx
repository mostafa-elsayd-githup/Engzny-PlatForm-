import { supabase } from "../../../supabase/supabaseClient";
import type { workerType } from "../../../Types/admin/GetWorker";

export const users = async (): Promise<workerType[]|null> => {
  const res = await supabase.from("/workerProfiles").select("*");
  return res.data;
};
