import { supabase } from "../../../supabase/supabaseClient";
import type { profileInterface } from "../../../Types/cliient/profileInterface";

export const upDatw_profile_form = async (
  profileData: profileInterface,
): Promise<void> => {
  console.log(profileData);
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw authError ?? new Error("المستخدم غير مسجل الدخول");
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      fullName: profileData?.fullName,
      address: profileData?.address,
      phone: profileData?.phone,
      whatsApp: profileData?.whatsApp,
      city: profileData?.city,
      building_details: profileData?.building_details,
    })
    .eq("id", user.id)
    .select("*");
  if (error) {
    throw error;
  }
};
