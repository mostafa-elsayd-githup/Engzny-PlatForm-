import { supabase } from "../../../supabase/supabaseClient";

export const deleted = async (itemId: string) => {
  const { data, error } = await supabase
    .from("services")
    .delete()
    .eq("id", itemId)
    .select("id");
  if (!data || data.length === 0) {
    throw new Error("لم يتم العثور على العنصر أو لا تملك صلاحية حذفه");
  }
  if (error) {
    throw error;
  }
  return data;
};
