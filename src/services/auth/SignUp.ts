import { supabase } from "../../../supabase/supabaseClient";
import type { registerInputs } from "../../Types/authFormInputs";

export const sginUp = async (data: registerInputs) => {
  const { email, password, fullName, address } = data;

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: email,
    password: password,
  });
  if (authError) {
    throw new Error(authError.message);
  }

  const userId = authData.user?.id;
  if (!userId) {
    throw new Error("تعذر الحصول على معرف المستخدم بعد التسجيل");
  }

  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .insert({
      fullName: fullName,
      address: address,
      role: "client",
    })
    .select()
    .single();
  if (profileError) {
    throw new Error(profileError.message);
  }
  return profileData?.role;
};
