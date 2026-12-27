import { supabase } from "../../../supabase/supabaseClient";

export const delete_order = async (itemId: string) => {
  const { error } = await supabase
    .from("orders")
    .delete()
    .eq("id", itemId);

  if (error) throw new Error(error.message);
};
