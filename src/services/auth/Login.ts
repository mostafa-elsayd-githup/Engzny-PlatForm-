import { supabase } from "../../supabase/supabaseClient";
import type { LoginFormInputs } from "../../Types/authFormInputs";

export const login = async (loginData: LoginFormInputs) => {
  const { data: authData, error: loginError } =
    await supabase.auth.signInWithPassword({
      email: loginData.email.trim(),
      password: loginData.password,
    });

  if (loginError) {
    throw new Error(loginError.message);
  }

  if (authData.user) {
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile?.role) {
      throw new Error(profileError?.message || "تعذّر جلب صلاحيات المستخدم");
    }

    if (profile.role === "worker") {
      const { error: presenceError } = await supabase
        .from("profiles")
        .update({
          is_online: true,
          last_seen_at: new Date().toISOString(),
        })
        .eq("id", authData.user.id);

      if (presenceError) {
        console.error("تعذر تحديث حالة تواجد الفني:", presenceError.message);
      }
    }

    return profile.role;
  }
};