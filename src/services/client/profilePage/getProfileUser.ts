import { supabase } from "../../../supabase/supabaseClient";
import type { profileInterface } from "../../../Types/cliient/profileInterface";

export const getProfile_user = async (): Promise<profileInterface> => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    throw authError ?? new Error("المستخدم غير مسجل الدخول");
  }
  const { data: profileUser, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id);
  if (error) throw new Error(error.message);

  return profileUser[0];
};
