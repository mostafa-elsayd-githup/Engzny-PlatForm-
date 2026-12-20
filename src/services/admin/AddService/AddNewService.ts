import { supabase } from "../../../supabase/supabaseClient";
import type { AddServiceFormType } from "../../../Types/admin/AddServiceFormType";
const TABLE = "/services";
const TABLE_FIELDS = { rating: null, reviews_count: null, worker_id: null };
export const onSubmitService = async (serviceData: AddServiceFormType) => {
  const { data } = await supabase
    .from(TABLE)
    .insert({ ...serviceData, ...TABLE_FIELDS })
    .select("*")
    .single();
  return data;
};

export const getService = async () => {
  const { data } = await supabase.from(TABLE).select("*");
  return data;
};
