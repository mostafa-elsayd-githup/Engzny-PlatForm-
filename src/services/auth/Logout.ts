import { supabase } from "../../supabase/supabaseClient";

const offLine = async () => {
  const {
    data: { user },
    error: aurhError,
  } = await supabase.auth.getUser();
  if (aurhError) throw new Error("يجب عليك التسجيل اولا");
  if (user) {
    const { error } = await supabase
      .from("profiles")
      .update({ is_online: false, last_seen_at: new Date().toISOString() })
      .eq("id", user.id);
    if (error) throw new Error("حدثت مشكله, اعد المحاوله");
  }
};

export const LogoutBtn = async () => {
  await offLine();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
};
