import { supabase } from "../../../supabase/supabaseClient";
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
  if (authData) {
    const { data: profile, error: ProfileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .single();
    if (ProfileError || !profile?.role) {
      throw new Error(ProfileError?.message || "تعذّر جلب صلاحيات المستخدم");
    }
    return profile.role;
  }
};
