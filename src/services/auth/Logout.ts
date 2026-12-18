import { supabase } from "../../../supabase/supabaseClient";

export const LogoutBtn = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
};
